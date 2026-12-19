import { useEffect, useMemo, useRef, useState, type ComponentProps, type RefObject } from "react"
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  ExternalLink,
  Gift,
  Moon,
  PanelLeft,
  RotateCcw,
  Search,
  Smartphone,
  Sun,
  Tablet,
  X,
  Zap,
} from "lucide-react"
import App, { DEFAULT_SAVED_CARDS, TEN_SAVED_CARDS, VERIFIED_SAVED_CARDS } from "@/App"
import { ExpressCashierCopy, type ExpressCashierCopyProps } from "@/components/express-cashier-copy"
import { AmountKeypad } from "@/components/cashier-ds/primitives"
import { cn } from "@/lib/utils"
import {
  bankDepositTransaction,
  depositTransaction,
  longTransactions,
  withdrawalTransaction,
} from "@/stories/cashier-fixtures"

const fundedDeposit = {
  id: 90,
  reference: "TXN-FUNDED-1",
  createdAt: "2026-11-04T15:00:00Z",
  method: "BLIK",
  amount: 850,
  fee: 0,
  currency: "PLN" as const,
  status: "success" as const,
}

const welcomeOffer = {
  id: "welcome-100",
  title: "100% welcome bonus",
  kind: "welcome" as const,
  matchPercent: 100,
  cap: 500,
  currency: "PLN" as const,
  wageringMultiplier: 3,
  wageringBasis: "bonus" as const,
  minDeposit: 50,
  maxBet: 200,
  maxCashout: null,
  expiryDays: 14,
  minOdds: "1.75+",
  gameWeightsNote: "Applies to sports bets with min. odds 1.75.",
  excludedGamesNote: "Cashed-out and void bets do not count.",
}

const reloadOffer = {
  id: "weekend-freebet-50",
  title: "Weekend reload",
  kind: "freebet" as const,
  matchPercent: 50,
  cap: 50,
  currency: "PLN" as const,
  wageringMultiplier: 1,
  wageringBasis: "bonus" as const,
  minDeposit: 100,
  maxBet: 200,
  maxCashout: null,
  expiryDays: 7,
  minOdds: "1.75+",
  availabilityNote: "Available Fri–Sun on any qualifying deposit of 100 PLN or more.",
  gameWeightsNote: "Use on any sports event (single or combo) with min. odds 1.75.",
  excludedGamesNote: "Winnings paid as cash; Freebet stake not returned. Cashed-out and void bets excluded.",
}

/**
 * Canonical returning-player reload — the same offer on Home Hub (D0), Card
 * Deposit (D5) and Success (D7) so the returning flow never swaps to the
 * first-deposit welcome offer. Mirrors screens-deposit.stories reloadOffer:
 * 100% match up to 100 PLN, min 100 PLN, 35× bonus wagering, 30 days.
 */
const returningReloadOffer = {
  id: "returning-reload-100",
  title: "100% reload bonus",
  kind: "reload" as const,
  matchPercent: 100,
  cap: 100,
  currency: "PLN" as const,
  wageringMultiplier: 35,
  wageringBasis: "bonus" as const,
  minDeposit: 100,
  maxBet: 5,
  maxCashout: 500,
  expiryDays: 30,
}

const boostedWelcomeOffer = {
  id: "boosted-150-spins",
  title: "150% Flash Boost",
  previousHeadline: "100%",
  kind: "welcome" as const,
  matchPercent: 150,
  cap: 750,
  freeSpins: 50,
  countdown: "15:25",
  currency: "PLN" as const,
  wageringMultiplier: 5,
  wageringBasis: "bonus" as const,
  minDeposit: 100,
  maxBet: 100,
  maxCashout: 3000,
  expiryDays: 10,
  minOdds: "1.80+",
  availabilityNote: "Time-limited boost for your next qualifying deposit before the timer expires.",
  gameWeightsNote: "Sportsbook bets at 1.80+ or Slots (100% contribution). Spins credited on Book of Dead.",
  excludedGamesNote: "Cashed-out, void, and live table bets do not contribute.",
}

const casinoReloadOffer = {
  id: "casino-reload-25x",
  title: "50% Casino Reload",
  kind: "reload" as const,
  matchPercent: 50,
  cap: 300,
  currency: "PLN" as const,
  wageringMultiplier: 25,
  wageringBasis: "bonus" as const,
  minDeposit: 100,
  maxBet: 20,
  maxCashout: 1500,
  expiryDays: 7,
  availabilityNote: "Available once per week on casino deposits of 100 PLN or more.",
  gameWeightsNote: "Slots count 100% toward wagering; Live & Table games count 10%.",
  excludedGamesNote: "Jackpot slots and bonus-buy features excluded while wagering.",
}

const lockedVipOffer = {
  id: "locked-vip-reload",
  title: "100% High-Roller Match",
  kind: "reload" as const,
  matchPercent: 100,
  cap: 1000,
  currency: "PLN" as const,
  wageringMultiplier: 10,
  wageringBasis: "bonus" as const,
  minDeposit: 200,
  maxBet: 250,
  maxCashout: 5000,
  expiryDays: 14,
  lockedReason: "Complete 1st deposit to unlock",
  availabilityNote: "Unlocks automatically after your first settled deposit.",
  gameWeightsNote: "Applies to sportsbook (min. odds 1.75+) and slots.",
  excludedGamesNote: "Withdrawing real balance early forfeits active bonus funds.",
}

type AppProps = ComponentProps<typeof App>
type ExplorerTheme = "dark" | "light"
type ViewportWidth = "375" | "560"
type ExplorerPlatform = "ios" | "android"
type ExplorerBrand = "novabet" | "voltplay" | "arenabet"
type ExplorerCardsPreset = "0" | "2" | "10"

const BRAND_PRESETS: Array<{ id: ExplorerBrand; label: string; dot: string }> = [
  { id: "novabet", label: "NovaBet", dot: "#006EFF" },
  { id: "voltplay", label: "VoltPlay", dot: "#A3E635" },
  { id: "arenabet", label: "ArenaBet", dot: "#FF5500" },
]

interface ScenarioItem {
  id: string
  group: "Deposit" | "Bonuses" | "Deposit Outcomes" | "Withdrawal" | "KYC" | "History" | "Empty States" | "Express Copy"
  label: string
  description: string
  badge?: string
  props: AppProps
  expressCopyProps?: ExpressCashierCopyProps
}

const SCENARIOS: ScenarioItem[] = [
  // Deposit
  {
    id: "home-all-elements",
    group: "Deposit",
    label: "All Elements · Home Hub",
    description: "Returning player home: collapsed pending withdrawals bar, 100% reload bonus (up to 100 PLN), quick deposit strip, daily limit, and methods.",
    badge: "All",
    props: {
      bonusOffer: returningReloadOffer,
      initialBonusOptedIn: true,
      dailyDepositLimit: 1000,
      initialTransactions: [
        { id: 101, reference: "TXN-RECENT-1", createdAt: new Date().toISOString(), method: "BLIK", amount: 250, fee: 0, currency: "PLN", status: "success" },
        { id: 102, reference: "TXN-RECENT-2", createdAt: "2026-11-06T12:00:00Z", method: "Card", destination: "Visa •••• 4242", amount: 500, fee: 15, currency: "PLN", status: "success" },
        { id: 103, reference: "TXN-RECENT-3", createdAt: "2026-11-05T16:00:00Z", method: "Apple Pay", amount: 300, fee: 0, currency: "PLN", status: "success" },
        {
          ...withdrawalTransaction,
          id: 201,
          reference: "TXN-WD-CANCEL",
          method: "Standard Elixir",
          destination: "mBank",
          amount: 200,
          fee: 0,
          status: "pending",
          direction: "withdrawal",
          cancelable: true,
        },
        {
          ...withdrawalTransaction,
          id: 202,
          reference: "TXN-WD-SENT",
          method: "Express Elixir",
          destination: "PKO BP",
          amount: 150,
          fee: 0,
          status: "pending",
          direction: "withdrawal",
          cancelable: false,
        },
      ],
    },
  },
  {
    id: "deposit-hub",
    group: "Deposit",
    label: "Deposit Home Hub",
    description: "Clean PL-licensed cashier home with hero balance and payment methods.",
    props: {},
  },
  {
    id: "deposit-blik",
    group: "Deposit",
    label: "BLIK",
    description: "6-digit BLIK code entry, 1-Click toggle, presets, and receipt summary.",
    props: { initialMethod: "blik", initialTransactions: [fundedDeposit] },
  },
  {
    id: "deposit-card",
    group: "Deposit",
    label: "Card (Visa / Mastercard)",
    description: "Returning card deposit: 850 PLN balance, standard saved card with CVV / CVC confirmation, and the same 100% reload bonus as Home Hub (not the welcome offer).",
    props: { initialMethod: "card", initialTransactions: [fundedDeposit], bonusOffer: returningReloadOffer, initialBonusOptedIn: true },
  },
  {
    id: "card-verified-1tap",
    group: "Deposit",
    label: "Card · Verified Card (1-Tap)",
    description: "Alternate saved-card state, not a step after the CVV screen: a different card (Visa •••• 9120) already verified with the bank, so we don't ask for CVV — your bank may still ask you to confirm.",
    badge: "Verified",
    props: {
      initialMethod: "card",
      initialTransactions: [fundedDeposit],
      initialSavedCards: VERIFIED_SAVED_CARDS,
      bonusOffer: returningReloadOffer,
      initialBonusOptedIn: true,
    },
  },
  {
    id: "deposit-card-saved-many",
    group: "Deposit",
    label: "Card — 10 saved cards",
    description: "Compact active card inline with Saved cards bottom sheet (8 active + 2 expired) and 10-card limit.",
    badge: "10 cards",
    props: { initialMethod: "card", initialTransactions: [fundedDeposit], initialSavedCards: TEN_SAVED_CARDS },
  },
  {
    id: "deposit-apple-pay",
    group: "Deposit",
    label: "Apple Pay",
    description: "Express Apple Pay deposit with brand-compliant Pay with Apple Pay CTA.",
    props: { initialMethod: "applepay", initialTransactions: [fundedDeposit] },
  },
  {
    id: "deposit-google-pay",
    group: "Deposit",
    label: "Google Pay",
    description: "Express Google Pay deposit with brand-compliant Pay with Google Pay CTA.",
    props: { initialMethod: "googlepay", initialTransactions: [fundedDeposit] },
  },
  {
    id: "deposit-p24",
    group: "Deposit",
    label: "Przelewy24",
    description: "Polish bank picker sheet + amount entry and borderless receipt summary.",
    props: { initialMethod: "p24", initialTransactions: [fundedDeposit] },
  },
  {
    id: "deposit-repeat",
    group: "Deposit",
    label: "Quick Repeat Strip",
    description: "Settled recent deposits strip with inline expandable repeat cards.",
    props: {
      initialTransactions: [
        { id: 10, reference: "TXN-RECENT-1", createdAt: "2026-11-07T18:00:00Z", method: "BLIK", amount: 100, fee: 0, currency: "PLN", status: "success" },
        { id: 11, reference: "TXN-RECENT-2", createdAt: "2026-11-06T12:00:00Z", method: "Card", amount: 250, fee: 7.5, currency: "PLN", status: "success" },
        { id: 12, reference: "TXN-RECENT-3", createdAt: "2026-11-05T16:00:00Z", method: "Apple Pay", amount: 500, fee: 0, currency: "PLN", status: "success" },
      ],
    },
  },
  {
    id: "deposit-bonus",
    group: "Deposit",
    label: "Welcome Bonus Offer",
    description: "Deposit hub with opt-in welcome bonus card and terms sheet.",
    props: { bonusOffer: welcomeOffer, initialBonusOptedIn: true },
  },
  {
    id: "deposit-bonus-active",
    group: "Deposit",
    label: "Active Bonus Wagering",
    description: "Active sportsbook bonus rollover progress (3× wagering).",
    props: {
      bonusOffer: welcomeOffer,
      initialBonusOptedIn: true,
      activeBonus: {
        offer: welcomeOffer,
        bonusAmount: 100,
        depositAmount: 100,
        contributed: 180,
        expiresAt: "in 12 days",
      },
    },
  },
  {
    id: "deposit-daily-limit",
    group: "Deposit",
    label: "Daily Deposit Limit",
    description: "BLIK deposit near daily limit cap (50 PLN remaining of 500 PLN).",
    props: {
      initialMethod: "blik",
      dailyDepositLimit: 500,
      initialTransactions: [
        {
          id: 101,
          reference: "TXN-DAILY-1",
          createdAt: new Date().toISOString(),
          method: "BLIK",
          amount: 450,
          fee: 0,
          currency: "PLN",
          status: "success",
          direction: "deposit",
        },
      ],
    },
  },
  {
    id: "deposit-provider-health",
    group: "Deposit",
    label: "Provider Health",
    description: "Degraded rails sink below healthy methods: Przelewy24 “Slower” (Bank delays right now), Card “Paused” (Daily cap reached).",
    props: {
      providerIssues: {
        p24: { detail: "Bank delays right now", badge: "Slower" },
        card: { detail: "Daily cap reached", badge: "Paused" },
      },
    },
  },
  {
    id: "deposit-daily-limit-reached",
    group: "Deposit",
    label: "Daily Deposit Limit Reached",
    description: "Home empty state when today’s daily deposit limit is fully used (0 PLN left); CTA opens responsible play limits.",
    props: {
      dailyDepositLimit: 500,
      initialTransactions: [
        {
          id: 101,
          reference: "TXN-DAILY-2",
          createdAt: new Date().toISOString(),
          method: "BLIK",
          amount: 500,
          fee: 0,
          currency: "PLN",
          status: "success",
          direction: "deposit",
        },
      ],
    },
  },
  {
    id: "deposit-card-block-unsupported",
    group: "Deposit",
    label: "Card Block — Unsupported",
    description: "Saved card isn’t supported for this transaction; amount stays ready, switch to BLIK or try another card.",
    badge: "Blocked",
    props: { initialMethod: "card", initialCardBlock: "unsupported" },
  },
  {
    id: "deposit-card-block-velocity",
    group: "Deposit",
    label: "Card Block — Velocity Cap",
    description: "Daily card limit reached for this card; amount stays ready, switch to BLIK or try another card.",
    badge: "Blocked",
    props: { initialMethod: "card", initialCardBlock: "velocity" },
  },
  {
    id: "deposit-responsible-limits",
    group: "Deposit",
    label: "Responsible Play Limits",
    description: "Open “Play limits”: daily limit exhausted (0 left), weekly/monthly remaining with reset notes.",
    props: {
      dailyDepositLimit: 500,
      weeklyDepositLimit: 2000,
      monthlyDepositLimit: 5000,
      initialTransactions: [
        {
          id: 101,
          reference: "TXN-LIMITS-1",
          createdAt: new Date().toISOString(),
          method: "BLIK",
          amount: 500,
          fee: 0,
          currency: "PLN",
          status: "success",
          direction: "deposit",
        },
      ],
    },
  },

  // Bonuses
  {
    id: "bonus-boosted-flash",
    group: "Bonuses",
    label: "Flash Boost (150% + 50 Spins)",
    description: "Time-limited boosted match with countdown timer, strikethrough upgrade, and Free Spins bundle.",
    badge: "Boost",
    props: {
      bonusOffer: boostedWelcomeOffer,
      initialBonusOptedIn: true,
      initialMethod: "blik",
    },
  },
  {
    id: "bonus-welcome-match",
    group: "Bonuses",
    label: "Welcome Match (3× Wagering)",
    description: "100% first-deposit match up to 500 PLN with 3× bonus wagering, 1.75+ min odds, and scannable rules.",
    props: {
      bonusOffer: welcomeOffer,
      initialBonusOptedIn: true,
      initialMethod: "blik",
    },
  },
  {
    id: "bonus-weekend-freebet",
    group: "Bonuses",
    label: "Weekend Freebet (+50 PLN)",
    description: "Zero-rollover Freebet offer with min odds 1.75+ and cash winnings payout.",
    props: {
      bonusOffer: reloadOffer,
      initialBonusOptedIn: true,
      initialMethod: "blik",
    },
  },
  {
    id: "bonus-casino-reload",
    group: "Bonuses",
    label: "Casino Reload (25× Wagering)",
    description: "50% casino reload up to 300 PLN with 25× rollover, game contribution weights, and 5× max cashout.",
    props: {
      bonusOffer: casinoReloadOffer,
      initialBonusOptedIn: true,
      initialMethod: "card",
    },
  },
  {
    id: "bonus-locked-state",
    group: "Bonuses",
    label: "Locked Offer (Gate)",
    description: "Unavailable bonus state explaining unlock criteria without blocking deposit flow.",
    props: {
      bonusOffer: lockedVipOffer,
      initialBonusOptedIn: false,
    },
  },
  {
    id: "bonus-active-rollover",
    group: "Bonuses",
    label: "Active Rollover Progress",
    description: "Live 3× wagering progress bar (640 / 1,500 PLN) with expiry countdown.",
    props: {
      bonusOffer: welcomeOffer,
      activeBonus: {
        offer: welcomeOffer,
        bonusAmount: 500,
        depositAmount: 500,
        contributed: 640,
        expiresAt: "18 Dec",
      },
    },
  },

  // Deposit Outcomes
  {
    id: "blik-pending",
    group: "Deposit Outcomes",
    label: "BLIK Awaiting Confirmation",
    description: "Live 2-minute BLIK confirmation countdown with expandable timeline.",
    badge: "Pending",
    props: { initialMethod: "blik", initialStatus: "pending" },
  },
  {
    id: "blik-delayed",
    group: "Deposit Outcomes",
    label: "BLIK Delayed Confirmation",
    description: "Delayed pending state with provider check notice and support action.",
    badge: "Pending",
    props: { initialMethod: "blik", initialStatus: "pending", initialDelayed: true },
  },
  {
    id: "blik-success",
    group: "Deposit Outcomes",
    label: "BLIK Successful",
    description: "Completed deposit receipt with 2-line timeline card and Back to game CTA.",
    badge: "Success",
    props: { initialMethod: "blik", initialStatus: "success" },
  },
  {
    id: "blik-failed",
    group: "Deposit Outcomes",
    label: "BLIK Failed",
    description: "Declined deposit with Choose another method primary recovery CTA.",
    badge: "Failed",
    props: { initialMethod: "blik", initialChargeState: "not_charged", initialStatus: "failed" },
  },
  {
    id: "blik-failed-bank",
    group: "Deposit Outcomes",
    label: "BLIK Declined by Bank",
    description: "Bank-specific decline explanation and recovery actions.",
    badge: "Failed",
    props: { initialMethod: "blik", initialChargeState: "not_charged", initialStatus: "failed", initialDeclineReason: "bank" },
  },
  {
    id: "blik-failed-funds",
    group: "Deposit Outcomes",
    label: "BLIK Insufficient Funds",
    description: "Insufficient balance decline state with clear zero-charge receipt.",
    badge: "Failed",
    props: { initialMethod: "blik", initialChargeState: "not_charged", initialStatus: "failed", initialDeclineReason: "funds" },
  },
  {
    id: "blik-expired",
    group: "Deposit Outcomes",
    label: "BLIK Code Expired",
    description: "2-minute BLIK window timed out with zero charge.",
    badge: "Expired",
    props: { initialMethod: "blik", initialChargeState: "not_charged", initialStatus: "expired" },
  },
  {
    id: "blik-canceled",
    group: "Deposit Outcomes",
    label: "BLIK Canceled",
    description: "Canceled before confirmation with timeline and recovery CTAs.",
    badge: "Canceled",
    props: { initialMethod: "blik", initialChargeState: "not_charged", initialStatus: "canceled" },
  },
  {
    id: "blik-unknown",
    group: "Deposit Outcomes",
    label: "BLIK Status Checking",
    description: "Indeterminate provider state prompting status check or support.",
    badge: "Unknown",
    props: { initialMethod: "blik", initialStatus: "unknown" },
  },

  // Withdrawal
  {
    id: "withdrawal-home",
    group: "Withdrawal",
    label: "Withdrawal Home",
    description: "Withdraw hub with available balance and eligible payout rails.",
    props: { initialMode: "withdrawal", initialTransactions: [depositTransaction] },
  },
  {
    id: "withdrawal-in-progress",
    group: "Withdrawal",
    label: "Home · Pending (With Cancel)",
    description: "Withdraw Home with a cancelable pending withdrawal (expands to timeline + Cancel withdrawal).",
    badge: "Cancelable",
    props: {
      initialMode: "withdrawal",
      initialTransactions: [
        { ...bankDepositTransaction, amount: 500 },
        {
          ...withdrawalTransaction,
          id: 10,
          reference: "TXN-WD-CANCEL",
          method: "Standard Elixir",
          destination: "mBank",
          amount: 250,
          fee: 0,
          status: "pending",
          cancelable: true,
        },
      ],
    },
  },
  {
    id: "withdrawal-in-progress-locked",
    group: "Withdrawal",
    label: "Home · Pending (Without Cancel)",
    description: "Withdraw Home with a non-cancelable pending withdrawal already sent to processor (Support only).",
    badge: "Pending",
    props: {
      initialMode: "withdrawal",
      initialTransactions: [
        { ...bankDepositTransaction, amount: 500 },
        {
          ...withdrawalTransaction,
          id: 11,
          reference: "TXN-WD-SENT",
          method: "Express Elixir",
          destination: "PKO BP",
          amount: 250,
          fee: 0,
          status: "pending",
          cancelable: false,
        },
      ],
    },
  },
  {
    id: "withdrawal-in-progress-both",
    group: "Withdrawal",
    label: "Home · Both Pending Cards",
    description: "Withdraw Home showing both cancelable and non-cancelable pending withdrawals together.",
    badge: "All",
    props: {
      initialMode: "withdrawal",
      initialTransactions: [
        { ...bankDepositTransaction, amount: 800 },
        {
          ...withdrawalTransaction,
          id: 12,
          reference: "TXN-WD-CANCEL",
          method: "Standard Elixir",
          destination: "mBank",
          amount: 250,
          fee: 0,
          status: "pending",
          cancelable: true,
        },
        {
          ...withdrawalTransaction,
          id: 13,
          reference: "TXN-WD-SENT",
          method: "Express Elixir",
          destination: "PKO BP",
          amount: 150,
          fee: 0,
          status: "pending",
          cancelable: false,
        },
      ],
    },
  },
  {
    id: "withdrawal-zero",
    group: "Empty States",
    label: "Zero Balance (Withdraw)",
    description: "Withdraw hub when balance is 0 PLN with Deposit shortcut.",
    props: { initialMode: "withdrawal", initialTransactions: [] },
  },
  {
    id: "withdrawal-low-balance",
    group: "Withdrawal",
    label: "Below Minimum (10 PLN)",
    description: "Withdrawal form when balance is below the 100 PLN minimum.",
    props: {
      initialMode: "withdrawal",
      initialMethod: "bank-transfer",
      initialTransactions: [{ ...bankDepositTransaction, amount: 10 }],
    },
  },
  {
    id: "withdrawal-bank",
    group: "Withdrawal",
    label: "Bank Transfer Payout",
    description: "Same-method bank transfer payout with destination confirmation.",
    props: { initialMode: "withdrawal", initialMethod: "bank-transfer", initialTransactions: [bankDepositTransaction] },
  },
  {
    id: "withdrawal-saved-card",
    group: "Withdrawal",
    label: "Saved Card Payout",
    description: "Same-method Visa payout (no CVV/expiry requested).",
    props: { initialMode: "withdrawal", initialMethod: "card", initialTransactions: [depositTransaction] },
  },
  {
    id: "withdrawal-express-elixir",
    group: "Withdrawal",
    label: "Express Elixir Payout",
    description: "Instant Polish bank transfer payout rail.",
    props: { initialMode: "withdrawal", initialMethod: "express-elixir", initialTransactions: [bankDepositTransaction] },
  },
  {
    id: "withdrawal-pending",
    group: "Withdrawal",
    label: "Withdrawal Pending",
    description: "Payout dispatched (Step 2 of 3 · Sending payout) with ETA and timeline.",
    badge: "Pending",
    props: {
      initialMode: "withdrawal",
      initialMethod: "card",
      initialStatus: "pending",
      initialTransactions: [depositTransaction, { ...withdrawalTransaction, status: "pending" }],
    },
  },
  {
    id: "withdrawal-success",
    group: "Withdrawal",
    label: "Withdrawal Complete",
    description: "Completed payout receipt and timeline.",
    badge: "Success",
    props: {
      initialMode: "withdrawal",
      initialMethod: "card",
      initialStatus: "success",
      initialTransactions: [depositTransaction, withdrawalTransaction],
    },
  },
  {
    id: "withdrawal-failed",
    group: "Withdrawal",
    label: "Withdrawal Failed",
    description: "Failed payout returned to balance with alternative method CTA.",
    badge: "Failed",
    props: {
      initialMode: "withdrawal",
      initialMethod: "card",
      initialStatus: "failed",
      initialTransactions: [depositTransaction, { ...withdrawalTransaction, status: "failed" }],
    },
  },
  {
    id: "withdrawal-active-bonus",
    group: "Withdrawal",
    label: "Active Bonus Wagering Gate",
    description: "Withdrawal hub warning when active bonus rollover is still incomplete.",
    props: {
      initialMode: "withdrawal",
      initialTransactions: [{ ...bankDepositTransaction, amount: 300 }],
      activeBonus: {
        offer: welcomeOffer,
        bonusAmount: 100,
        depositAmount: 100,
        contributed: 180,
        expiresAt: "2026-12-20T23:59:59Z",
      },
    },
  },

  // KYC
  {
    id: "kyc-required",
    group: "KYC",
    label: "KYC Gate Required",
    description: "Unverified Polish account gate before unlocking withdrawals.",
    props: { initialMode: "withdrawal", kycStatus: "unverified", initialTransactions: [bankDepositTransaction] },
  },
  {
    id: "kyc-checklist",
    group: "KYC",
    label: "KYC 3-Step Checklist",
    description: "Personal details & PESEL, Photo ID, and Polish IBAN verification steps.",
    props: { initialMode: "withdrawal", kycStatus: "unverified", initialKycStep: "checklist", initialTransactions: [bankDepositTransaction] },
  },
  {
    id: "kyc-pending",
    group: "KYC",
    label: "KYC Under Review",
    description: "Submitted verification waiting for approval.",
    props: { initialMode: "withdrawal", kycStatus: "pending", initialKycStep: "submitted", initialTransactions: [bankDepositTransaction] },
  },
  {
    id: "kyc-verified",
    group: "KYC",
    label: "KYC Verified",
    description: "Verification approved confirmation leading back to withdrawals.",
    props: { initialMode: "withdrawal", kycStatus: "unverified", initialKycStep: "verified", initialTransactions: [bankDepositTransaction] },
  },

  // History
  {
    id: "history-pending-cancelable",
    group: "History",
    label: "History · Pending (With Cancel)",
    description: "Transaction history with cancelable pending withdrawal & deposit (expands to Cancel + Support).",
    badge: "Cancelable",
    props: {
      initialView: "transactions",
      initialTransactions: [
        { id: 1, reference: "TXN-WD-CANCEL", createdAt: "2026-11-07T18:30:00Z", method: "Standard Elixir", destination: "mBank", amount: 250, fee: 0, currency: "PLN", status: "pending", direction: "withdrawal", cancelable: true },
        { id: 2, reference: "TXN-4F82B1C9", createdAt: "2026-11-07T18:00:00Z", method: "BLIK", amount: 100, fee: 0, currency: "PLN", status: "pending", delayed: true, cancelable: true },
        { id: 3, reference: "TXN-38A91F02", createdAt: "2026-11-06T14:30:00Z", method: "Card", amount: 950, fee: 0, currency: "PLN", status: "success" },
      ],
    },
  },
  {
    id: "history-pending-locked",
    group: "History",
    label: "History · Pending (Without Cancel)",
    description: "Transaction history with non-cancelable pending withdrawal & deposit (Support only, no Cancel button).",
    badge: "Pending",
    props: {
      initialView: "transactions",
      initialTransactions: [
        { id: 1, reference: "TXN-WD-SENT", createdAt: "2026-11-07T18:30:00Z", method: "Express Elixir", destination: "PKO BP", amount: 250, fee: 0, currency: "PLN", status: "pending", direction: "withdrawal", cancelable: false },
        { id: 2, reference: "TXN-4F82B1C9", createdAt: "2026-11-07T18:00:00Z", method: "BLIK", amount: 100, fee: 0, currency: "PLN", status: "pending", cancelable: false },
        { id: 3, reference: "TXN-38A91F02", createdAt: "2026-11-06T14:30:00Z", method: "Card", amount: 950, fee: 0, currency: "PLN", status: "success" },
      ],
    },
  },
  {
    id: "history-populated",
    group: "History",
    label: "Transaction History",
    description: "Mixed pending, successful, and failed transactions with expandable rows.",
    props: {
      initialView: "transactions",
      initialTransactions: [
        { id: 1, reference: "TXN-4F82B1C9", createdAt: "2026-11-07T18:00:00Z", method: "BLIK", amount: 100, fee: 0, currency: "PLN", status: "pending", delayed: true, cancelable: true },
        { id: 2, reference: "TXN-38A91F02", createdAt: "2026-11-06T14:30:00Z", method: "Card", amount: 250, fee: 0, currency: "PLN", status: "success" },
        { id: 3, reference: "TXN-7B42D301", createdAt: "2026-11-05T09:15:00Z", method: "BLIK", amount: 100, fee: 0, currency: "PLN", status: "failed" },
        { id: 4, reference: "TXN-4D37E2AB", createdAt: "2026-10-15T10:00:00Z", method: "Bank transfer", amount: 500, fee: 0, currency: "PLN", status: "success", direction: "withdrawal" },
        { id: 5, reference: "TXN-1A84C902", createdAt: "2026-10-10T13:20:00Z", method: "BLIK", amount: 950, fee: 0, currency: "PLN", status: "success" },
      ],
    },
  },
  {
    id: "history-long",
    group: "History",
    label: "Long History List",
    description: "Scrollable multi-month transaction feed.",
    props: { initialView: "transactions", initialTransactions: longTransactions },
  },
  {
    id: "history-empty",
    group: "Empty States",
    label: "Empty History",
    description: "Zero transactions empty state.",
    props: { initialView: "transactions", initialTransactions: [] },
  },
  {
    id: "redirect-bank",
    group: "Deposit Outcomes",
    label: "Redirect · Bank (P24)",
    description: "Redirect interstitial while the provider hands off to the bank.",
    props: { initialMethod: "p24", initialStatus: "pending", initialRedirecting: true },
  },
  {
    id: "card-success-returning",
    group: "Deposit Outcomes",
    label: "Card · Success (Returning)",
    description: "+100 PLN deposit on top of the 850 PLN returning balance reads 950 PLN in the header, with the +100 PLN reload bonus shown in the details.",
    badge: "Success",
    props: {
      initialMethod: "card",
      initialStatus: "success",
      initialBalance: 850,
      bonusOffer: returningReloadOffer,
      initialBonusOptedIn: true,
    },
  },
  {
    id: "redirect-3ds",
    group: "Deposit Outcomes",
    label: "Redirect · 3D Secure (Card)",
    description: "Bank security-check interstitial before your bank confirms.",
    props: { initialMethod: "card", initialStatus: "pending", initialRedirecting: true },
  },
  {
    id: "history-error",
    group: "Empty States",
    label: "History Error",
    description: "Failed history load with retry prompt.",
    props: { initialView: "transactions", initialHistoryState: "error" },
  },
  {
    id: "history-filter-empty",
    group: "Empty States",
    label: "History — Filter Empty",
    description: "A filter with no matching transactions and the way back to All.",
    props: {
      initialView: "transactions",
      initialHistoryFilter: "failed",
      initialTransactions: [
        { id: 101, reference: "TXN-OK-1", createdAt: new Date().toISOString(), method: "BLIK", amount: 250, fee: 0, currency: "PLN", status: "success" },
        { id: 102, reference: "TXN-OK-2", createdAt: "2026-11-06T12:00:00Z", method: "Card", destination: "Visa •••• 4242", amount: 500, fee: 15, currency: "PLN", status: "success" },
      ],
    },
  },
  {
    id: "history-detail-failed",
    group: "History",
    label: "Failed Deposit Receipt",
    description: "Expanded detail view for a failed BLIK deposit.",
    props: {
      initialView: "transactions",
      initialDetailTransaction: 1,
      initialTransactions: [
        { id: 1, reference: "TXN-7B42D301", createdAt: "2026-11-07T18:00:00Z", method: "BLIK", amount: 100, fee: 0, currency: "PLN", status: "failed", chargeState: "not_charged", declineReason: "funds" },
      ],
    },
  },
  {
    id: "history-detail-withdrawal",
    group: "History",
    label: "Pending Withdrawal Receipt",
    description: "Expanded detail view for a pending bank transfer payout.",
    props: {
      initialView: "transactions",
      initialDetailTransaction: 1,
      initialTransactions: [
        { id: 1, reference: "TXN-WD-PENDING", createdAt: "2026-11-07T18:00:00Z", method: "Bank transfer", amount: 500, fee: 0, currency: "PLN", status: "pending", direction: "withdrawal", eta: "1–2 business days" },
        { id: 2, reference: "TXN-1A84C902", createdAt: "2026-11-05T13:20:00Z", method: "BLIK", amount: 1200, fee: 0, currency: "PLN", status: "success" },
      ],
    },
  },
  // Express Copy (Yandex Pay UI elements adapted to real iGaming gateway logic)
  {
    id: "express-copy-first-time",
    group: "Express Copy",
    label: "First-Time Visitor Hub",
    description: "Copy screen: 0 PLN balance, Deposit/Withdraw tabs, single-row 100% welcome bonus switch, and floating pill-row methods (no saved cards or recent deposits).",
    badge: "Copy",
    props: {},
    expressCopyProps: {
      visitor: "first-time",
      initialStep: "hub",
      initialBonusEnabled: true,
    },
  },
  {
    id: "express-copy-returning",
    group: "Express Copy",
    label: "Returning · Recent Visa (CVV)",
    description: "Copy screen: returning player hub with 144×96 tinted Recent Deposits carousel and Visa •••• 4920 expanded inline for 3-digit CVV/CVC confirmation.",
    badge: "Copy",
    props: {},
    expressCopyProps: {
      visitor: "returning",
      initialStep: "hub",
      initialExpandedRecentId: "recent-visa",
      initialBonusEnabled: true,
    },
  },
  {
    id: "express-copy-returning-blik",
    group: "Express Copy",
    label: "Returning · Recent BLIK (Code)",
    description: "Copy screen: returning player hub with BLIK recent deposit expanded inline for fresh 6-digit BLIK code entry and 2-line Deposit CTA.",
    badge: "Copy",
    props: {},
    expressCopyProps: {
      visitor: "returning",
      initialStep: "hub",
      initialExpandedRecentId: "recent-blik",
      initialBonusEnabled: true,
    },
  },
  {
    id: "express-copy-success",
    group: "Express Copy",
    label: "Ambient Glow Success",
    description: "Copy screen: calm emerald top radial wash, centered method badge + status dot, oversized tabular amount, and bottom bonus perk card.",
    badge: "Success",
    props: {},
    expressCopyProps: {
      visitor: "returning",
      initialStep: "success",
      initialAmount: 500,
      initialExpandedRecentId: "recent-visa",
      initialBonusEnabled: true,
    },
  },
  {
    id: "express-copy-declined",
    group: "Express Copy",
    label: "Ambient Glow Declined",
    description: "Copy screen: soft coral top glow, concise decline copy, direct retry CTA, and one-tap switch payment method sheet.",
    badge: "Failed",
    props: {},
    expressCopyProps: {
      visitor: "returning",
      initialStep: "declined",
      initialAmount: 500,
      initialExpandedRecentId: "recent-visa",
      initialBonusEnabled: true,
    },
  },
]

// "Bonuses" showcase scenarios stay deep-linkable by URL but are not listed
// in the explorer sidebar (presentation trim; bonus-on-deposit scenarios
// under Deposit still cover the bonus UI).
const GROUP_ORDER: ScenarioItem["group"][] = [
  "Deposit",
  "Deposit Outcomes",
  "Withdrawal",
  "KYC",
  "History",
  "Empty States",
  "Express Copy",
]

const FEATURED_SCENARIOS: Array<{ id: string; shortLabel: string }> = [
  { id: "deposit-hub", shortLabel: "Home Hub" },
  { id: "deposit-blik", shortLabel: "BLIK" },
  { id: "withdrawal-in-progress-both", shortLabel: "Withdrawal" },
  { id: "kyc-checklist", shortLabel: "KYC Flow" },
]

function readInitialParams(): {
  scenarioId: string
  theme: ExplorerTheme
  width: ViewportWidth
  platform: ExplorerPlatform
  brand: ExplorerBrand
  bonus: boolean
  cards: ExplorerCardsPreset
  /** True only when `?cards=` was present (or the toolbar preset was picked):
   *  otherwise a scenario's own `initialSavedCards` (e.g. Verified 1-Tap) wins. */
  cardsExplicit: boolean
  embed: boolean
  showControls: boolean
  showSwitcher: boolean
  showComplianceFooter: boolean
  chrome: "ios" | "none"
} {
  const params = new URLSearchParams(window.location.search)
  const rawScenario = params.get("scenario")
  const matched = SCENARIOS.find((s) => s.id === rawScenario)
  const rawTheme = params.get("theme")
  const rawWidth = params.get("width")
  const rawPlatform = params.get("os")
  const rawBrand = params.get("brand")
  const rawBonus = params.get("bonus")
  const rawCards = params.get("cards")
  const matchedBrand = BRAND_PRESETS.find((b) => b.id === rawBrand)?.id ?? "novabet"
  const cards: ExplorerCardsPreset =
    rawCards === "0" || rawCards === "2" || rawCards === "10"
      ? rawCards
      : matched?.id === "deposit-card-saved-many"
        ? "10"
        : "2"
  const embed = params.get("embed") === "1" || params.get("embed") === "true"
  const showControls = params.get("controls") !== "0"
  const showSwitcher = params.get("switcher") === "1" || params.get("switcher") === "true"
  const showComplianceFooter = params.get("footer") !== "0"
  const chrome = params.get("chrome") === "ios" ? "ios" : "none"
  return {
    scenarioId: matched ? matched.id : SCENARIOS[0].id,
    theme: rawTheme === "light" ? "light" : "dark",
    width: rawWidth === "560" ? "560" : "375",
    platform: rawPlatform === "android" ? "android" : "ios",
    brand: matchedBrand,
    bonus: rawBonus === "1" || rawBonus === "true",
    cards,
    cardsExplicit: rawCards !== null,
    embed,
    showControls,
    showSwitcher,
    showComplianceFooter,
    chrome,
  }
}

/**
 * Embedded demo keypad guard:
 * On touch devices inside `?embed=1`, suppresses the OS native keyboard on
 * numeric/code fields (`inputMode="none"`) and docks the design system's own
 * AmountKeypad instead so iOS/Android keyboards never cover the widget UI.
 */
function EmbeddedTouchKeypad({
  containerRef,
  isDark,
}: {
  containerRef: RefObject<HTMLDivElement | null>
  isDark: boolean
}) {
  const [activeInput, setActiveInput] = useState<HTMLInputElement | null>(null)
  const [allowDecimal, setAllowDecimal] = useState(false)
  const blurTimerRef = useRef<number | null>(null)
  const [isCoarse, setIsCoarse] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(pointer: coarse)").matches : false,
  )

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)")
    const onChange = (e: MediaQueryListEvent) => setIsCoarse(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    const root = containerRef.current
    if (!root || !isCoarse) return

    const classifyNumeric = (el: HTMLInputElement): "decimal" | "numeric" | null => {
      const orig = (el.getAttribute("data-embed-orig-inputmode") ?? el.getAttribute("inputmode") ?? "").toLowerCase()
      const type = (el.getAttribute("type") ?? "text").toLowerCase()
      const ac = (el.getAttribute("autocomplete") ?? "").toLowerCase()
      if (orig === "decimal") return "decimal"
      if (
        orig === "numeric" ||
        orig === "tel" ||
        type === "number" ||
        type === "tel" ||
        type === "password" ||
        ac === "one-time-code" ||
        ac === "cc-number" ||
        ac === "cc-exp" ||
        ac === "cc-csc"
      ) {
        return "numeric"
      }
      return null
    }

    const patchInput = (el: HTMLInputElement) => {
      const kind = classifyNumeric(el)
      if (!kind) return
      if (!el.hasAttribute("data-embed-orig-inputmode")) {
        el.setAttribute("data-embed-orig-inputmode", el.getAttribute("inputmode") ?? kind)
      }
      if (el.getAttribute("inputmode") !== "none") {
        el.setAttribute("inputmode", "none")
      }
    }

    const scanAll = () => {
      root.querySelectorAll("input").forEach((node) => {
        if (node instanceof HTMLInputElement) patchInput(node)
      })
    }

    scanAll()
    const observer = new MutationObserver(scanAll)
    observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["inputmode"] })

    const onFocusIn = (e: FocusEvent) => {
      const target = e.target
      if (!(target instanceof HTMLInputElement)) return
      const kind = classifyNumeric(target)
      if (!kind || target.disabled || target.readOnly) return
      patchInput(target)
      if (blurTimerRef.current !== null) {
        window.clearTimeout(blurTimerRef.current)
        blurTimerRef.current = null
      }
      setAllowDecimal(kind === "decimal")
      setActiveInput(target)
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "center" })
      }, 90)
    }

    const onFocusOut = () => {
      if (blurTimerRef.current !== null) window.clearTimeout(blurTimerRef.current)
      blurTimerRef.current = window.setTimeout(() => {
        setActiveInput(null)
      }, 140)
    }

    root.addEventListener("focusin", onFocusIn)
    root.addEventListener("focusout", onFocusOut)

    return () => {
      observer.disconnect()
      root.removeEventListener("focusin", onFocusIn)
      root.removeEventListener("focusout", onFocusOut)
      if (blurTimerRef.current !== null) window.clearTimeout(blurTimerRef.current)
    }
  }, [containerRef, isCoarse])

  const mutateValue = (transform: (val: string, start: number, end: number) => { value: string; caret: number }) => {
    const input = activeInput
    if (!input || !document.body.contains(input)) {
      setActiveInput(null)
      return
    }
    if (blurTimerRef.current !== null) {
      window.clearTimeout(blurTimerRef.current)
      blurTimerRef.current = null
    }
    const val = input.value
    let start = val.length
    let end = val.length
    try {
      if (typeof input.selectionStart === "number") start = input.selectionStart
      if (typeof input.selectionEnd === "number") end = input.selectionEnd
    } catch {
      // password/number inputs may restrict selection access
    }
    const { value: nextRaw, caret } = transform(val, start, end)
    const maxLen = input.maxLength
    const next = maxLen > 0 ? nextRaw.slice(0, maxLen) : nextRaw
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set
    setter?.call(input, next)
    input.dispatchEvent(new Event("input", { bubbles: true }))
    try {
      const clamped = Math.min(caret, next.length)
      input.setSelectionRange(clamped, clamped)
    } catch {
      // ignore if unsupported
    }
    input.focus({ preventScroll: true })
  }

  const dismiss = () => {
    if (blurTimerRef.current !== null) window.clearTimeout(blurTimerRef.current)
    activeInput?.blur()
    setActiveInput(null)
  }

  if (!isCoarse || !activeInput) return null

  return (
    <div
      className={cn(
        "relative z-[100] w-full shrink-0 border-t px-3 pb-[max(env(safe-area-inset-bottom,0px),12px)] pt-1.5 shadow-[0_-8px_28px_rgba(0,0,0,0.08)]",
        isDark ? "border-white/10 bg-[#121319] text-[#F5F5FA]" : "border-black/10 bg-[#F4F6F9] text-[#111218]",
      )}
      onMouseDown={(e) => e.preventDefault()}
      onTouchStart={(e) => e.stopPropagation()}
    >
      <div className="mx-auto max-w-[440px]">
        <div className="mb-1 flex items-center justify-between px-1">
          <span className="type-caption-1 font-medium text-muted-foreground">
            {allowDecimal ? "Enter amount" : "Enter digits"}
          </span>
          <button
            type="button"
            onClick={dismiss}
            className={cn(
              "rounded-full px-3 py-1 type-caption-1 font-semibold transition-opacity active:opacity-70",
              isDark ? "bg-white/12 text-white" : "bg-black/8 text-[#111218]",
            )}
          >
            Done
          </button>
        </div>
        <AmountKeypad
          compact
          className="gap-0.5"
          decimalLabel={allowDecimal ? "," : ""}
          disabled={false}
          onDigit={(d) =>
            mutateValue((val, s, e) => ({
              value: val.slice(0, s) + d + val.slice(e),
              caret: s + 1,
            }))
          }
          onDecimal={() => {
            if (!allowDecimal) return
            mutateValue((val, s, e) => {
              const next = val.slice(0, s) + "," + val.slice(e)
              return { value: next, caret: s + 1 }
            })
          }}
          onBackspace={() =>
            mutateValue((val, s, e) => {
              if (s !== e) return { value: val.slice(0, s) + val.slice(e), caret: s }
              if (s <= 0) return { value: val, caret: 0 }
              return { value: val.slice(0, s - 1) + val.slice(e), caret: s - 1 }
            })
          }
        />
      </div>
    </div>
  )
}

export function ScenarioExplorer() {
  const embedRootRef = useRef<HTMLDivElement | null>(null)
  const initial = useMemo(() => readInitialParams(), [])
  const [activeId, setActiveId] = useState<string>(initial.scenarioId)
  const [theme, setTheme] = useState<ExplorerTheme>(initial.theme)
  const [width, setWidth] = useState<ViewportWidth>(initial.width)
  const [platform, setPlatform] = useState<ExplorerPlatform>(initial.platform)
  const [brand, setBrand] = useState<ExplorerBrand>(initial.brand)
  const [bonusOn, setBonusOn] = useState<boolean>(initial.bonus)
  const [cardsPreset, setCardsPreset] = useState<ExplorerCardsPreset>(initial.cards)
  const [cardsExplicit, setCardsExplicit] = useState(initial.cardsExplicit)
  const [query, setQuery] = useState("")
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true,
  )
  const [openGroups, setOpenGroups] = useState<Set<ScenarioItem["group"]>>(() => new Set(GROUP_ORDER))
  const searching = query.trim().length > 0
  const [resetCount, setResetCount] = useState(0)

  const featuredItems = useMemo(
    () =>
      FEATURED_SCENARIOS.map((entry) => {
        const scenario = SCENARIOS.find((s) => s.id === entry.id)
        return scenario ? { ...entry, scenario } : null
      }).filter((item): item is { id: string; shortLabel: string; scenario: ScenarioItem } => item !== null),
    [],
  )

  const activeScenario = useMemo(
    () => SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0],
    [activeId],
  )
  const activeIndex = useMemo(
    () => SCENARIOS.findIndex((s) => s.id === activeScenario.id),
    [activeScenario.id],
  )

  const filteredScenarios = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SCENARIOS
    return SCENARIOS.filter(
      (s) =>
        s.label.toLowerCase().includes(q) ||
        s.group.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        (s.badge?.toLowerCase().includes(q) ?? false),
    )
  }, [query])

  const groupedScenarios = useMemo(
    () =>
      GROUP_ORDER.map((group) => ({
        group,
        items: filteredScenarios.filter((s) => s.group === group),
      })).filter((section) => section.items.length > 0),
    [filteredScenarios],
  )

  const toggleGroup = (group: ScenarioItem["group"]) =>
    setOpenGroups((prev) => {
      const next = new Set(prev)
      if (next.has(group)) next.delete(group)
      else next.add(group)
      return next
    })

  // Keep the active scenario's group expanded (e.g. when selected from Featured).
  useEffect(() => {
    const activeGroup = SCENARIOS.find((s) => s.id === activeId)?.group
    if (activeGroup) setOpenGroups((prev) => (prev.has(activeGroup) ? prev : new Set(prev).add(activeGroup)))
  }, [activeId])

  // Allow parent embeds to switch brand, theme, or scenario instantaneously without iframe reload
  useEffect(() => {
    if (!initial.embed) return
    const handleMessage = (event: MessageEvent) => {
      const data = event.data
      if (!data || typeof data !== "object" || data.type !== "cashier-set") return
      if (typeof data.brand === "string" && BRAND_PRESETS.some((b) => b.id === data.brand)) {
        setBrand(data.brand as ExplorerBrand)
      }
      if (data.theme === "light" || data.theme === "dark") {
        setTheme(data.theme)
      }
      if (typeof data.scenario === "string" && SCENARIOS.some((s) => s.id === data.scenario)) {
        setActiveId(data.scenario)
        setResetCount(0)
        const targetScenario = SCENARIOS.find((s) => s.id === data.scenario)
        if (targetScenario?.group === "Bonuses" || targetScenario?.props?.activeBonus) {
          setBonusOn(true)
        }
      }
    }
    window.addEventListener("message", handleMessage)
    return () => window.removeEventListener("message", handleMessage)
  }, [initial.embed])

  useEffect(() => {
    const url = new URL(window.location.href)
    url.searchParams.set("scenario", activeScenario.id)
    url.searchParams.set("theme", theme)
    url.searchParams.set("width", width)
    url.searchParams.set("os", platform)
    url.searchParams.set("brand", brand)
    url.searchParams.set("bonus", bonusOn ? "1" : "0")
    if (cardsExplicit) url.searchParams.set("cards", cardsPreset)
    else url.searchParams.delete("cards")
    if (initial.embed) {
      url.searchParams.set("embed", "1")
      if (!initial.showControls) url.searchParams.set("controls", "0")
      if (initial.showSwitcher) url.searchParams.set("switcher", "1")
      if (initial.chrome === "ios") url.searchParams.set("chrome", "ios")
    }
    window.history.replaceState(null, "", url.toString())
  }, [activeScenario.id, theme, width, platform, brand, bonusOn, cardsPreset, cardsExplicit, initial.embed, initial.showControls, initial.showSwitcher])

  const fullExplorerHref = useMemo(() => {
    const params = new URLSearchParams({
      scenario: activeScenario.id,
      theme,
      width,
      os: platform,
      brand,
      bonus: bonusOn ? "1" : "0",
      ...(cardsExplicit ? { cards: cardsPreset } : {}),
    })
    return `${window.location.pathname}?${params.toString()}`
  }, [activeScenario.id, theme, width, platform, brand, bonusOn, cardsPreset, cardsExplicit])

  const selectScenario = (id: string) => {
    setActiveId(id)
    setResetCount(0)
    const target = SCENARIOS.find((s) => s.id === id)
    if (target?.group === "Bonuses" || target?.props?.activeBonus || id === "deposit-bonus" || id === "deposit-bonus-active") {
      setBonusOn(true)
    }
    if (id === "deposit-card-saved-many") {
      setCardsPreset("10")
      setCardsExplicit(true)
    }
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setSidebarOpen(false)
    }
  }

  const goRelative = (delta: number) => {
    const nextIdx = (activeIndex + delta + SCENARIOS.length) % SCENARIOS.length
    selectScenario(SCENARIOS[nextIdx].id)
  }

  const isDark = theme === "dark"

  const resolvedPlatform =
    activeScenario.props?.platform ??
    (activeScenario.props?.initialMethod === "googlepay"
      ? "android"
      : activeScenario.props?.initialMethod === "applepay"
        ? "ios"
        : platform)

  const resolvedScenarioProps = useMemo<AppProps>(() => {
    const base = activeScenario.props ?? {}
    const withTransactions =
      resolvedPlatform === "android" && base.initialTransactions
        ? {
            ...base,
            initialTransactions: base.initialTransactions.map((tx) =>
              tx.method === "Apple Pay" ? { ...tx, method: "Google Pay" } : tx,
            ),
          }
        : base

    const withSavedCards = {
      ...withTransactions,
      initialSavedCards:
        !cardsExplicit && withTransactions.initialSavedCards
          ? withTransactions.initialSavedCards
          : cardsPreset === "0"
            ? []
            : cardsPreset === "10"
              ? TEN_SAVED_CARDS
              : DEFAULT_SAVED_CARDS,
      // Outcome fixtures start with the player's existing balance so the
      // header does not read 0 while a deposit is still pending.
      initialBalance:
        withTransactions.initialTransactions || base.initialStatus === undefined
          ? withTransactions.initialBalance
          : 700,
    }

    if (!bonusOn && activeScenario.group !== "Bonuses" && !withSavedCards.activeBonus) {
      return {
        ...withSavedCards,
        bonusOffer: null,
        activeBonus: undefined,
        initialBonusOptedIn: false,
      }
    }

    if (withSavedCards.bonusOffer || withSavedCards.activeBonus) {
      return withSavedCards
    }

    return {
      ...withSavedCards,
      bonusOffer: reloadOffer,
      initialBonusOptedIn: true,
    }
  }, [activeScenario.props, resolvedPlatform, bonusOn, cardsPreset, cardsExplicit])

  if (initial.embed) {
    const iosBar =
      initial.chrome === "ios" ? (
        <div
          aria-hidden="true"
          className="flex h-8 w-full shrink-0 items-center justify-between px-6 font-sans type-caption-1 font-semibold text-foreground select-none"
        >
          <span>9:41</span>
          <span className="inline-flex items-center gap-1.5">
            <svg width="14" height="10" viewBox="0 0 16 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.3" y="5" width="3" height="6" rx="1"/><rect x="8.6" y="2.5" width="3" height="8.5" rx="1"/><rect x="13" y="0" width="3" height="11" rx="1"/></svg>
            <svg width="13" height="10" viewBox="0 0 16 12" fill="currentColor"><path d="M8 9.2a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm-3.6-2a5.2 5.2 0 0 1 7.2 0l1.2-1.2a6.9 6.9 0 0 0-9.6 0l1.2 1.2zm-2.5-2.5a8.8 8.8 0 0 1 12.2 0L15.3 3.5a10.5 10.5 0 0 0-14.6 0l1.2 1.2z"/></svg>
            <svg width="21" height="10" viewBox="0 0 25 12" fill="none"><rect x="0.7" y="0.7" width="20.6" height="10.6" rx="2.8" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2"/><rect x="2.5" y="2.5" width="17" height="7" rx="1.4" fill="currentColor"/><path d="M23 4.2v3.6a1.6 1.6 0 0 0 0-3.6z" fill="currentColor" fillOpacity="0.45"/></svg>
          </span>
        </div>
      ) : null

    return (
      <div
        ref={embedRootRef}
        className={cn(
          "flex w-full flex-col items-center",
          initial.showControls ? "min-h-svh justify-center gap-3 p-3 sm:p-4" : "h-dvh overflow-hidden p-0",
          isDark ? "dark bg-[#09090D] text-[#F5F5FA]" : "bg-[#F4F7FA] text-[#111218]",
        )}
      >
        {initial.showControls ? (
          <div className="flex w-full max-w-[520px] flex-wrap items-center justify-center gap-2">
            {initial.showSwitcher ? (
              <div
                className={cn(
                  "flex flex-wrap items-center justify-center gap-1 rounded-xl border p-1 type-caption-1",
                  isDark ? "border-white/10 bg-[#111118]" : "border-black/10 bg-white",
                )}
                role="tablist"
                aria-label="Featured scenarios"
              >
                {featuredItems.map((item) => {
                  const active = item.id === activeScenario.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveId(item.id)
                        setResetCount(0)
                      }}
                      className={cn(
                        "rounded-lg px-2.5 py-1 font-medium transition-colors",
                        active
                          ? isDark
                            ? "bg-teal-400/15 text-white ring-1 ring-teal-300/30"
                            : "bg-teal-600/10 text-teal-900 ring-1 ring-teal-600/25"
                          : isDark
                            ? "text-white/65 hover:bg-white/5 hover:text-white"
                            : "text-black/65 hover:bg-black/5 hover:text-black",
                      )}
                    >
                      {item.shortLabel}
                    </button>
                  )
                })}
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {/* Brand switcher */}
              <div
                className={cn(
                  "inline-flex items-center rounded-lg border p-0.5 type-caption-1",
                  isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white",
                )}
                role="group"
                aria-label="White-label brand"
              >
                {BRAND_PRESETS.map((preset) => {
                  const active = brand === preset.id
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setBrand(preset.id)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-medium transition-colors",
                        active
                          ? isDark
                            ? "bg-white/15 text-white"
                            : "bg-black/8 text-black"
                          : isDark
                            ? "text-white/60 hover:text-white"
                            : "text-black/60 hover:text-black",
                      )}
                    >
                      <span
                        className="size-2 shrink-0 rounded-full"
                        style={{ backgroundColor: preset.dot }}
                        aria-hidden="true"
                      />
                      <span>{preset.label}</span>
                    </button>
                  )
                })}
              </div>

              <div
                className={cn(
                  "inline-flex items-center rounded-lg border p-0.5 type-caption-1",
                  isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white",
                )}
                role="group"
                aria-label="Mobile OS"
              >
                {(
                  [
                    { id: "ios", label: "iOS" },
                    { id: "android", label: "Android" },
                  ] as const
                ).map((option) => {
                  const active = platform === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setPlatform(option.id)}
                      className={cn(
                        "rounded-md px-2 py-1 font-medium transition-colors",
                        active
                          ? isDark
                            ? "bg-white/15 text-white"
                            : "bg-black/8 text-black"
                          : isDark
                            ? "text-white/60 hover:text-white"
                            : "text-black/60 hover:text-black",
                      )}
                    >
                      {option.label}
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
                aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
                className={cn(
                  "inline-flex h-7 items-center gap-1 rounded-lg border px-2 type-caption-1 font-medium transition-colors",
                  isDark ? "border-white/10 bg-white/5 text-white hover:bg-white/10" : "border-black/10 bg-white text-black hover:bg-black/5",
                )}
              >
                {isDark ? <Moon className="size-3" /> : <Sun className="size-3" />}
                <span>{isDark ? "Dark" : "Light"}</span>
              </button>

              <button
                type="button"
                onClick={() => setResetCount((c) => c + 1)}
                aria-label="Reset scenario"
                className={cn(
                  "inline-flex h-7 items-center gap-1 rounded-lg border px-2 type-caption-1 font-medium transition-colors",
                  isDark ? "border-white/10 bg-white/5 text-white hover:bg-white/10" : "border-black/10 bg-white text-black hover:bg-black/5",
                )}
              >
                <RotateCcw className="size-3" />
              </button>

              <a
                href={fullExplorerHref}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex h-7 items-center gap-1 rounded-lg border px-2 type-caption-1 font-medium transition-colors",
                  isDark ? "border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white" : "border-black/10 bg-white text-black/80 hover:bg-black/5 hover:text-black",
                )}
              >
                <span>All {SCENARIOS.length}</span>
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : null}

        <div
          data-brand={brand}
          className={cn(
            isDark ? "dark cashier-ds" : "cashier-paper",
            "overflow-hidden transition-[width] duration-200",
            initial.showControls
              ? "rounded-sheet [&>main]:min-h-0 [&>main]:p-0 [&>main>section]:h-[760px] [&>main>section]:max-h-[calc(100svh-88px)] [&>main>section]:w-full [&>main>section]:max-w-none [&>main>section]:rounded-none [&>main>section]:border-0 [&>main>section]:ring-0"
              : initial.chrome === "ios"
                ? "flex min-h-0 w-full flex-1 flex-col bg-background text-foreground [&>main]:min-h-0 [&>main]:h-auto [&>main]:flex-1 [&>main]:bg-transparent [&>main]:p-0 [&>main>section]:h-full [&>main>section]:min-h-0 [&>main>section]:w-full [&>main>section]:max-w-none [&>main>section]:rounded-none [&>main>section]:border-0 [&>main>section]:bg-transparent [&>main>section]:!ring-0 [&>main>section]:!shadow-none"
                : "flex min-h-0 w-full flex-1 flex-col overflow-y-auto [&>main]:min-h-full [&>main]:flex-1 [&>main]:p-0 [&>main>section]:min-h-full [&>main>section]:w-full [&>main>section]:max-w-none [&>main>section]:rounded-none [&>main>section]:border-0 [&>main>section]:ring-0",
            initial.showControls &&
              (isDark
                ? "ring-1 ring-hairline shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
                : "shadow-[0_20px_60px_-15px_rgba(15,23,42,0.12)]"),
          )}
          style={{ width: initial.showControls ? `${width}px` : "100%", maxWidth: "100%" }}
        >
          {iosBar}
          {activeScenario.expressCopyProps ? (
            <ExpressCashierCopy
              key={`${activeScenario.id}-${resolvedPlatform}-${resetCount}`}
              platform={resolvedPlatform}
              {...activeScenario.expressCopyProps}
            />
          ) : (
            <App
              key={`${activeScenario.id}-${resolvedPlatform}-${resetCount}`}
              platform={resolvedPlatform}
              {...resolvedScenarioProps}
              hideComplianceFooter={!initial.showComplianceFooter}
            />
          )}
        </div>
        <EmbeddedTouchKeypad containerRef={embedRootRef} isDark={isDark} />
      </div>
    )
  }

  return (
    <div className={cn("relative flex h-svh w-full overflow-hidden", isDark ? "dark bg-[#09090D] text-[#F5F5FA]" : "bg-[#F4F7FA] text-[#111218]")}>
      {/* Mobile drawer backdrop */}
      {sidebarOpen ? (
        <div
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-xs md:hidden"
        />
      ) : null}

      {/* Sidebar */}
      {sidebarOpen ? (
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-40 flex w-[min(300px,85vw)] shrink-0 flex-col border-r shadow-2xl md:static md:z-auto md:w-[280px] md:shadow-none",
            isDark ? "border-white/10 bg-[#111118]" : "border-black/10 bg-white",
          )}
        >
          <div className={cn("flex items-center justify-between gap-2 border-b px-4 py-3", isDark ? "border-white/10" : "border-black/10")}>
            <div>
              <h1 className="type-headline font-semibold">Cashier Scenarios</h1>
              <p className={cn("type-caption-1", isDark ? "text-white/50" : "text-black/50")}>
                {SCENARIOS.length} interactive flows
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Hide sidebar"
              className={cn(
                "flex size-8 items-center justify-center rounded-lg transition-colors",
                isDark ? "text-white/60 hover:bg-white/10 hover:text-white" : "text-black/60 hover:bg-black/5 hover:text-black",
              )}
            >
              <X className="size-4" />
            </button>
          </div>

          <div className={cn("border-b p-3", isDark ? "border-white/10" : "border-black/10")}>
            <div className="relative">
              <Search className={cn("pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2", isDark ? "text-white/40" : "text-black/40")} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search scenarios..."
                aria-label="Search scenarios"
                className={cn(
                  "h-9 w-full rounded-lg border pl-8 pr-8 type-footnote outline-none transition-colors",
                  isDark
                    ? "border-white/10 bg-white/5 text-white placeholder:text-white/40 focus:border-teal-400/50"
                    : "border-black/10 bg-black/[0.03] text-black placeholder:text-black/40 focus:border-teal-600/60",
                )}
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className={cn("absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5", isDark ? "text-white/50 hover:text-white" : "text-black/50 hover:text-black")}
                >
                  <X className="size-3.5" />
                </button>
              ) : null}
            </div>
          </div>

          <nav className="flex-1 space-y-4 overflow-y-auto p-3" aria-label="Cashier scenarios">
            {!query.trim() ? (
              <div className="space-y-1.5">
                <p
                  className={cn(
                    "flex items-center gap-1.5 px-2 type-caption-2 font-semibold uppercase",
                    isDark ? "text-teal-300/80" : "text-teal-700/80",
                  )}
                >
                  <Zap className="size-3" aria-hidden="true" />
                  <span>Featured · Start Here</span>
                </p>
                <div className="grid grid-cols-2 gap-1">
                  {featuredItems.map((item) => {
                    const active = item.id === activeScenario.id
                    return (
                      <button
                        key={`featured-${item.id}`}
                        type="button"
                        onClick={() => {
                          setActiveId(item.id)
                          setResetCount(0)
                        }}
                        className={cn(
                          "truncate rounded-lg px-2 py-1.5 text-left type-caption-1 font-medium transition-colors",
                          active
                            ? isDark
                              ? "bg-teal-400/15 text-white ring-1 ring-teal-300/30"
                              : "bg-teal-600/10 text-teal-900 ring-1 ring-teal-600/25"
                            : isDark
                              ? "bg-white/[0.04] text-white/75 hover:bg-white/10 hover:text-white"
                              : "bg-black/[0.03] text-black/75 hover:bg-black/[0.07] hover:text-black",
                        )}
                      >
                        {item.shortLabel}
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : null}

            {groupedScenarios.length === 0 ? (
              <p className={cn("px-2 py-6 text-center type-footnote", isDark ? "text-white/50" : "text-black/50")}>
                No scenarios match "{query}".
              </p>
            ) : (
              groupedScenarios.map((section) => {
                const isOpen = searching || openGroups.has(section.group)
                return (
                <div key={section.group} className="space-y-0.5">
                  <button
                    type="button"
                    onClick={() => toggleGroup(section.group)}
                    aria-expanded={isOpen}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left type-caption-2 font-semibold uppercase transition-colors",
                      isDark ? "text-white/45 hover:bg-white/5 hover:text-white/70" : "text-black/45 hover:bg-black/[0.04] hover:text-black/70",
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-1">
                      <ChevronDown
                        className={cn("size-3 shrink-0 transition-transform duration-150", !isOpen && "-rotate-90")}
                        aria-hidden="true"
                      />
                      <span className="truncate">{section.group}</span>
                    </span>
                    <span className={cn("shrink-0 type-caption-2 tabular-nums", isDark ? "text-white/25" : "text-black/25")}>
                      {section.items.length}
                    </span>
                  </button>
                  {isOpen ? (
                    <ul className="space-y-0.5">
                      {section.items.map((item) => {
                        const active = item.id === activeScenario.id
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => selectScenario(item.id)}
                              className={cn(
                                "flex w-full items-center justify-between gap-2 rounded-lg pl-6 pr-2.5 py-2 text-left type-footnote transition-colors",
                                active
                                  ? isDark
                                    ? "bg-teal-400/15 font-semibold text-white ring-1 ring-teal-300/30"
                                    : "bg-teal-600/10 font-semibold text-teal-900 ring-1 ring-teal-600/25"
                                  : isDark
                                    ? "text-white/75 hover:bg-white/5 hover:text-white"
                                    : "text-black/75 hover:bg-black/5 hover:text-black",
                              )}
                            >
                              <span className="truncate">{item.label}</span>
                              {item.badge ? (
                                <span
                                  className={cn(
                                    "shrink-0 rounded-full px-1.5 py-0.5 type-caption-2 font-semibold",
                                    (item.badge === "All" || item.badge === "Copy" || item.badge === "10 cards" || item.badge === "Boost") && (isDark ? "bg-teal-400/15 text-teal-200" : "bg-teal-600/12 text-teal-800"),
                                    item.badge === "Success" && (isDark ? "bg-[#30D158]/18 text-[#30D158]" : "bg-[#30D158]/20 text-[#077B53]"),
                                    item.badge === "Failed" && (isDark ? "bg-[#FF453A]/18 text-[#FF453A]" : "bg-[#FF453A]/16 text-[#CC2E24]"),
                                    (item.badge === "Pending" || item.badge === "Cancelable") && (isDark ? "bg-[#FF9F0A]/18 text-[#FF9F0A]" : "bg-[#FF9F0A]/18 text-[#AD5000]"),
                                    (item.badge === "Expired" || item.badge === "Canceled" || item.badge === "Unknown") && (isDark ? "bg-white/10 text-white/70" : "bg-black/10 text-black/65"),
                                  )}
                                >
                                  {item.badge}
                                </span>
                              ) : null}
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  ) : null}
                </div>
                )
              })
            )}
          </nav>
        </aside>
      ) : null}

      {/* Main workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header
          className={cn(
            "flex shrink-0 flex-col gap-2 border-b px-3 py-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:px-4 sm:py-2.5",
            isDark ? "border-white/10 bg-[#111118]" : "border-black/10 bg-white",
          )}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            {!sidebarOpen ? (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Show sidebar"
                className={cn(
                  "flex size-8 items-center justify-center rounded-lg border transition-colors",
                  isDark ? "border-white/10 text-white/75 hover:bg-white/10" : "border-black/10 text-black/75 hover:bg-black/5",
                )}
              >
                <PanelLeft className="size-4" />
              </button>
            ) : null}

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => goRelative(-1)}
                aria-label="Previous scenario"
                className={cn(
                  "flex size-7 items-center justify-center rounded-md border transition-colors",
                  isDark ? "border-white/10 text-white/70 hover:bg-white/10 hover:text-white" : "border-black/10 text-black/70 hover:bg-black/5 hover:text-black",
                )}
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => goRelative(1)}
                aria-label="Next scenario"
                className={cn(
                  "flex size-7 items-center justify-center rounded-md border transition-colors",
                  isDark ? "border-white/10 text-white/70 hover:bg-white/10 hover:text-white" : "border-black/10 text-black/70 hover:bg-black/5 hover:text-black",
                )}
              >
                <ChevronRight className="size-4" />
              </button>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="truncate type-footnote font-semibold">{activeScenario.label}</span>
                <span className={cn("hidden rounded-full px-2 py-0.5 type-caption-2 font-medium sm:inline-block", isDark ? "bg-white/10 text-white/65" : "bg-black/5 text-black/60")}>
                  {activeScenario.group} · {activeIndex + 1}/{SCENARIOS.length}
                </span>
              </div>
              <p className={cn("hidden truncate type-caption-1 md:block", isDark ? "text-white/50" : "text-black/50")}>
                {activeScenario.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:gap-2 sm:overflow-visible sm:pb-0">
            {/* White-label brand switcher */}
            <div
              className={cn(
                "inline-flex shrink-0 items-center rounded-lg border p-0.5 type-caption-1",
                isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-black/[0.03]",
              )}
              role="group"
              aria-label="White-label brand"
            >
              {BRAND_PRESETS.map((preset) => {
                const active = brand === preset.id
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setBrand(preset.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-medium transition-colors",
                      active
                        ? isDark
                          ? "bg-white/15 text-white"
                          : "bg-white text-black shadow-xs"
                        : isDark
                          ? "text-white/60 hover:text-white"
                          : "text-black/60 hover:text-black",
                    )}
                  >
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: preset.dot }}
                      aria-hidden="true"
                    />
                    <span>{preset.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Width switcher */}
            <div
              className={cn(
                "hidden items-center rounded-lg border p-0.5 type-caption-1 sm:inline-flex",
                isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-black/[0.03]",
              )}
              role="group"
              aria-label="Viewport width"
            >
              {(
                [
                  { id: "375", label: "375px", icon: Smartphone },
                  { id: "560", label: "560px", icon: Tablet },
                ] as const
              ).map((option) => {
                const Icon = option.icon
                const active = width === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setWidth(option.id)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition-colors",
                      active
                        ? isDark
                          ? "bg-white/15 text-white"
                          : "bg-white text-black shadow-xs"
                        : isDark
                          ? "text-white/60 hover:text-white"
                          : "text-black/60 hover:text-black",
                    )}
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    <span>{option.label}</span>
                  </button>
                )
              })}
            </div>

            {/* OS wallet switcher (Apple Pay on iOS, Google Pay on Android) */}
            <div
              className={cn(
                "inline-flex shrink-0 items-center rounded-lg border p-0.5 type-caption-1",
                isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-black/[0.03]",
              )}
              role="group"
              aria-label="Mobile OS"
            >
              {(
                [
                  { id: "ios", label: "iOS" },
                  { id: "android", label: "Android" },
                ] as const
              ).map((option) => {
                const active = platform === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setPlatform(option.id)}
                    className={cn(
                      "rounded-md px-2 py-1 font-medium transition-colors",
                      active
                        ? isDark
                          ? "bg-white/15 text-white"
                          : "bg-white text-black shadow-xs"
                        : isDark
                          ? "text-white/60 hover:text-white"
                          : "text-black/60 hover:text-black",
                    )}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>

            {/* Bonus toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={bonusOn}
              onClick={() => setBonusOn((b) => !b)}
              className={cn(
                "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 type-caption-1 font-medium transition-colors",
                bonusOn
                  ? isDark
                    ? "border-teal-400/30 bg-teal-400/15 text-white hover:bg-teal-400/20"
                    : "border-teal-600/25 bg-teal-600/10 text-teal-900 hover:bg-teal-600/15"
                  : isDark
                    ? "border-white/10 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
                    : "border-black/10 bg-white text-black/55 hover:bg-black/5 hover:text-black",
              )}
            >
              <Gift className="size-3.5" aria-hidden="true" />
              <span>Bonus {bonusOn ? "On" : "Off"}</span>
            </button>

            {/* Saved cards count */}
            <div
              className={cn(
                "inline-flex h-8 shrink-0 items-center gap-0.5 rounded-lg border p-0.5 type-caption-1",
                isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-black/[0.03]",
              )}
              role="group"
              aria-label="Saved cards"
            >
              <span
                className={cn(
                  "inline-flex items-center gap-1 px-1.5 font-medium",
                  isDark ? "text-white/60" : "text-black/60",
                )}
              >
                <CreditCard className="size-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Cards</span>
              </span>
              {(["0", "2", "10"] as const).map((preset) => {
                const active = cardsPreset === preset
                return (
                  <button
                    key={preset}
                    type="button"
                    aria-pressed={active}
                    onClick={() => { setCardsPreset(preset); setCardsExplicit(true) }}
                    className={cn(
                      "rounded-md px-2 py-1 font-medium tabular-nums transition-colors",
                      active
                        ? isDark
                          ? "bg-white/15 text-white"
                          : "bg-white text-black shadow-xs"
                        : isDark
                          ? "text-white/60 hover:text-white"
                          : "text-black/60 hover:text-black",
                    )}
                  >
                    {preset}
                  </button>
                )
              })}
            </div>

            {/* Theme toggle */}
            <button
              type="button"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              className={cn(
                "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 type-caption-1 font-medium transition-colors",
                isDark ? "border-white/10 bg-white/5 text-white hover:bg-white/10" : "border-black/10 bg-white text-black hover:bg-black/5",
              )}
            >
              {isDark ? <Moon className="size-3.5" /> : <Sun className="size-3.5" />}
              <span>{isDark ? "Dark" : "Light"}</span>
            </button>

            {/* Reset state */}
            <button
              type="button"
              onClick={() => setResetCount((c) => c + 1)}
              className={cn(
                "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 type-caption-1 font-medium transition-colors",
                isDark ? "border-white/10 bg-white/5 text-white hover:bg-white/10" : "border-black/10 bg-white text-black hover:bg-black/5",
              )}
            >
              <RotateCcw className="size-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </header>

        {/* Live widget stage */}
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden p-0 sm:p-5">
          <div
            data-brand={brand}
            className={cn(
              isDark ? "dark cashier-ds" : "cashier-paper",
              "h-full overflow-hidden rounded-none transition-[width] duration-200 sm:max-h-[760px] sm:rounded-sheet [&>main]:h-full [&>main]:min-h-0 [&>main]:p-0 [&>main>section]:h-full [&>main>section]:max-h-full [&>main>section]:w-full [&>main>section]:max-w-none [&>main>section]:rounded-none [&>main>section]:border-0 [&>main>section]:ring-0",
              isDark
                ? "sm:ring-1 sm:ring-hairline sm:shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
                : "sm:shadow-[0_20px_60px_-15px_rgba(15,23,42,0.12)]",
            )}
            style={{ width: `${width}px`, maxWidth: "100%" }}
          >
            {activeScenario.expressCopyProps ? (
              <ExpressCashierCopy
                key={`${activeScenario.id}-${resolvedPlatform}-${bonusOn}-${resetCount}`}
                platform={resolvedPlatform}
                {...activeScenario.expressCopyProps}
                initialBonusEnabled={bonusOn}
              />
            ) : (
              <App
                key={`${activeScenario.id}-${resolvedPlatform}-${bonusOn}-${cardsPreset}-${resetCount}`}
                platform={resolvedPlatform}
                {...resolvedScenarioProps}
                hideComplianceFooter={!initial.showComplianceFooter}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
