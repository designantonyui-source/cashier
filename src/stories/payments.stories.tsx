import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import {
  CardFields,
  DEFAULT_SAVED_CARDS,
  MethodDetails,
  MethodList,
  methods as cashierMethods,
} from '@/App'
import {
  FormCard,
  ToggleCard,
} from '@/components/cashier-ds/primitives'

const meta: Meta = {
  title: 'Organisms/Payment Forms',
  parameters: {
    docs: {
      description: {
        component:
          'Payment form specimens from the live widget: method choices, card details and errors, saved-card and wallet deposit forms.',
      },
    },
  },
}
export default meta
type Story = StoryObj

const methods = ['blik', 'bank-transfer', 'card'].map(id => {
  const method = cashierMethods.fiat.find(method => method.id === id)!
  return id === 'card' ? { ...method, badge: '2 saved cards' } : method
})
const p24Method = cashierMethods.fiat.find(method => method.id === 'p24')!
const applePayMethod = cashierMethods.fiat.find(method => method.id === 'applepay')!

function ChoicesExample() {
  const [selected, setSelected] = useState('')
  return (
    <div className="grid max-w-xl gap-3">
      <MethodList methods={methods} label="Payment methods" onSelect={setSelected} bonusEligibleIds={['blik']} />
      {selected && <p className="type-footnote text-muted-foreground">Selected: {selected}</p>}
    </div>
  )
}
export const MethodChoices: Story = { render: () => <ChoicesExample /> }

function CardExample({ attempted = false }: { attempted?: boolean }) {
  const [details, setDetails] = useState({ number: '', expiry: '', cvc: '', holder: '' })
  const [saveCard, setSaveCard] = useState(false)
  return (
    <div className="grid max-w-xl gap-3">
      <FormCard>
        <CardFields
          details={details}
          attempted={attempted}
          onChange={(field, value) => setDetails(current => ({ ...current, [field]: value }))}
        />
      </FormCard>
      <ToggleCard
        id={attempted ? 'story-save-card-errors' : 'story-save-card'}
        label="Save card for later"
        description="Faster deposits next time. No need to re-enter card details."
        checked={saveCard}
        onCheckedChange={setSaveCard}
      />
    </div>
  )
}
export const CardDetails: Story = { render: () => <CardExample /> }
export const CardErrors: Story = { render: () => <CardExample attempted /> }

function SavedCardDepositExample() {
  const [amount, setAmount] = useState('100')
  const [cvc, setCvc] = useState('')
  const [bank, setBank] = useState('')
  const [code, setCode] = useState('')
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', holder: '' })
  return (
    <div className="max-w-xl">
      <MethodDetails
        method={methods[2]}
        amount={amount}
        currency="PLN"
        amountError={null}
        cardDetails={card}
        cardAttempted={false}
        activeSavedCard={DEFAULT_SAVED_CARDS[0]}
        savedCardCvc={cvc}
        onSavedCardCvcChange={setCvc}
        onOpenSavedCards={() => {}}
        blikCode={code}
        setBlikCode={setCode}
        bank={bank}
        setBank={setBank}
        onAmountChange={setAmount}
        onCardChange={(field, value) => setCard(current => ({ ...current, [field]: value }))}
      />
    </div>
  )
}
export const SavedCardForm: Story = { name: 'Saved Card Deposit', render: () => <SavedCardDepositExample /> }

function CardBlockExample({ block }: { block: 'unsupported' | 'velocity' }) {
  const [amount, setAmount] = useState('250')
  const [cvc, setCvc] = useState('')
  const [bank, setBank] = useState('')
  const [code, setCode] = useState('')
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', holder: '' })
  return (
    <div className="max-w-xl">
      <MethodDetails
        method={methods[2]}
        amount={amount}
        currency="PLN"
        amountError={null}
        cardDetails={card}
        cardAttempted={false}
        activeSavedCard={DEFAULT_SAVED_CARDS[0]}
        savedCardCvc={cvc}
        onSavedCardCvcChange={setCvc}
        onOpenSavedCards={() => {}}
        cardBlock={block}
        onSwitchToBlik={() => {}}
        blikCode={code}
        setBlikCode={setCode}
        bank={bank}
        setBank={setBank}
        onAmountChange={setAmount}
        onCardChange={(field, value) => setCard(current => ({ ...current, [field]: value }))}
      />
    </div>
  )
}
export const CardBlockUnsupported: Story = { name: 'Card Block — Unsupported', render: () => <CardBlockExample block="unsupported" /> }
export const CardBlockVelocity: Story = { name: 'Card Block — Velocity Cap', render: () => <CardBlockExample block="velocity" /> }

function BlikExample({ oneClick = false }: { oneClick?: boolean }) {
  const [amount, setAmount] = useState('100')
  const [code, setCode] = useState('')
  const [bank, setBank] = useState('')
  const [blikOneClick, setBlikOneClick] = useState(false)
  const [blikOneClickActive, setBlikOneClickActive] = useState(oneClick)
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', holder: '' })
  return (
    <div className="max-w-xl">
      <MethodDetails
        method={{ ...methods[0], flow: 'blik' }}
        amount={amount}
        currency="PLN"
        amountError={null}
        cardDetails={card}
        cardAttempted={false}
        blikCode={code}
        setBlikCode={setCode}
        blikOneClick={blikOneClick}
        onBlikOneClickChange={setBlikOneClick}
        blikOneClickActive={blikOneClickActive}
        onUseBlikCodeInstead={() => setBlikOneClickActive(false)}
        bank={bank}
        setBank={setBank}
        onAmountChange={setAmount}
        onCardChange={(field, value) => setCard(current => ({ ...current, [field]: value }))}
      />
    </div>
  )
}
export const BlikAndFeeBreakdown: Story = { name: 'BLIK Deposit Form', render: () => <BlikExample /> }
export const BlikOneClickForm: Story = { name: 'BLIK 1-Click Active', render: () => <BlikExample oneClick /> }

function BankExample({ methodId = 'p24' }: { methodId?: string }) {
  const [amount, setAmount] = useState('250')
  const [bank, setBank] = useState('')
  const [code, setCode] = useState('')
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', holder: '' })
  const method = cashierMethods.fiat.find(m => m.id === methodId) ?? p24Method
  return (
    <div className="max-w-xl">
      <MethodDetails
        method={method}
        amount={amount}
        currency="PLN"
        amountError={null}
        cardDetails={card}
        cardAttempted={false}
        blikCode={code}
        setBlikCode={setCode}
        bank={bank}
        setBank={setBank}
        onAmountChange={setAmount}
        onCardChange={(field, value) => setCard(current => ({ ...current, [field]: value }))}
      />
    </div>
  )
}
export const BankTransferForm: Story = { name: 'Bank Transfer Form (Przelewy24)', render: () => <BankExample /> }
export const TrustlyForm: Story = { name: 'Bank Form (Trustly)', render: () => <BankExample methodId="trustly" /> }

function WalletExample({ methodId = 'applepay' }: { methodId?: string }) {
  const [amount, setAmount] = useState('250')
  const [bank, setBank] = useState('')
  const [code, setCode] = useState('')
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', holder: '' })
  const method = cashierMethods.fiat.find(m => m.id === methodId) ?? applePayMethod
  return (
    <div className="max-w-xl">
      <MethodDetails
        method={method}
        amount={amount}
        currency="PLN"
        amountError={null}
        cardDetails={card}
        cardAttempted={false}
        blikCode={code}
        setBlikCode={setCode}
        bank={bank}
        setBank={setBank}
        onAmountChange={setAmount}
        onCardChange={(field, value) => setCard(current => ({ ...current, [field]: value }))}
      />
    </div>
  )
}
export const WalletForm: Story = { name: 'Wallet Deposit Form (Apple Pay)', render: () => <WalletExample /> }
export const PaysafecardForm: Story = { name: 'Voucher Form (Paysafecard)', render: () => <WalletExample methodId="paysafecard" /> }
