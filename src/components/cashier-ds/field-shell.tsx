import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

/**
 * FieldShell — the one box/label recipe every cashier field is composed from.
 *
 * Kinds own only their value anatomy; the shell owns everything else:
 * - Text   (`FloatingInput`): floating label inside the box, or borderless
 *   (`grouped`) inside a card that owns the surface and hairlines.
 * - Money  (`CurrencyAmountField`): the Text kind with a currency suffix —
 *   floating label, left-aligned value (Money Field).
 * - Code   (`CodeInput`): grouped digits (`428 913`) with Paste/Clear inside.
 * - Picker (`SheetPickerField`): a button trigger styled as the same box,
 *   with its label above the box only — no inside floating label (that
 *   anatomy is reserved for the typed Text/Money fields).
 *
 * Heights are named tokens, not per-component literals: `text` 56px is the
 * primary-control rung every standalone field uses (Text, Money, Code,
 * Picker alike); `grouped` 54px is the borderless field row inside a
 * grouped card.
 */
export const fieldHeights = {
  text: "h-14",
  grouped: "h-[54px]",
} as const

export type FieldHeight = keyof typeof fieldHeights

type FieldBoxTone = "surface" | "well" | "grouped" | "flat" | "page"
type FieldFocusPseudo = "within" | "visible" | "focus"

/* Complete class literals per focus pseudo so Tailwind's scanner sees them. */
const FOCUS_RING: Record<FieldFocusPseudo, string> = {
  within: "focus-within:border-primary focus-within:ring-[3px] focus-within:ring-accent-ring",
  visible:
    "focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-accent-ring",
  focus: "focus:border-primary focus:ring-[3px] focus:ring-accent-ring",
}

const FOCUS_RING_GROUPED: Record<FieldFocusPseudo, string> = {
  within: "focus-within:ring-2 focus-within:ring-inset focus-within:ring-primary dark:focus-within:ring-primary",
  visible: "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary dark:focus-visible:ring-primary",
  focus: "focus:ring-2 focus:ring-inset focus:ring-primary dark:focus:ring-primary",
}

const FOCUS_RING_FLAT: Record<FieldFocusPseudo, string> = {
  within: "focus-within:border-2 focus-within:border-primary focus-within:ring-[3px] focus-within:ring-accent-ring",
  visible:
    "focus-visible:border-2 focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-accent-ring",
  focus: "focus:border-2 focus:border-primary focus:ring-[3px] focus:ring-accent-ring",
}

const FOCUS_RING_ERROR: Record<FieldFocusPseudo, string> = {
  within: "focus-within:border-danger focus-within:ring-danger/15 dark:focus-within:ring-danger/20",
  visible: "focus-visible:border-danger focus-visible:ring-danger/15 dark:focus-visible:ring-danger/20",
  focus: "focus:border-danger focus:ring-danger/15 dark:focus:ring-danger/20",
}

const FOCUS_RING_ERROR_GROUPED: Record<FieldFocusPseudo, string> = {
  within: "focus-within:ring-danger dark:focus-within:ring-danger",
  visible: "focus-visible:ring-danger dark:focus-visible:ring-danger",
  focus: "focus:ring-danger dark:focus:ring-danger",
}

/**
 * The shared control box: radius, hairline border, surface ground, the one
 * focus ring, and the one error treatment. `tone="well"` is the recessed
 * ground CodeInput uses outside cards; `tone="grouped"` is borderless (the
 * parent card owns surface/hairlines) with an inset focus ring instead;
 * `tone="flat"` keeps the white surface ground and the control radius but
 * drops the border (parent tinted card owns the separation, e.g. the amount
 * field in the Amount Card), with the Figma Input Focus treatment on focus
 * (2px primary border + ring) and the inset danger ring on error. `tone="page"` is the standalone picker ground on the page
 * surface (Figma Selector Field Surface=Page: surface-2 fill, no border,
 * e.g. KYC Document type), with the same ring-only focus/error as `flat`.
 */
export function fieldBoxClassName({
  tone = "surface",
  error = false,
  disabled = false,
  focusPseudo = "within",
}: {
  tone?: FieldBoxTone
  error?: boolean
  disabled?: boolean
  focusPseudo?: FieldFocusPseudo
} = {}) {
  return cn(
    tone === "flat" || tone === "page"
      ? cn(
          "rounded-control transition-[box-shadow,background-color] duration-150",
          tone === "page" ? "bg-surface-2" : "bg-surface-1",
          FOCUS_RING_FLAT[focusPseudo],
        )
      : tone === "grouped"
      ? cn(
          "border-0 bg-transparent transition-[box-shadow,background-color] duration-150",
          FOCUS_RING_GROUPED[focusPseudo],
        )
      : cn(
          "rounded-control border border-hairline transition-[border-color,box-shadow,background-color] duration-150 dark:border-hairline-strong",
          tone === "well" ? "bg-well dark:bg-well" : "bg-surface-1",
          FOCUS_RING[focusPseudo],
        ),
    error &&
      (tone === "grouped" || tone === "flat" || tone === "page"
        ? cn("ring-2 ring-inset ring-danger/70 dark:ring-danger/60", FOCUS_RING_ERROR_GROUPED[focusPseudo])
        : cn("border-danger/70 dark:border-danger/60", FOCUS_RING_ERROR[focusPseudo])),
    disabled && "pointer-events-none opacity-50",
  )
}

/** Label row for above-label fields: field label left, status/helper right. */
export function FieldLabelRow({
  htmlFor,
  label,
  trailing,
  error = false,
  className,
}: {
  htmlFor?: string
  label: ReactNode
  trailing?: ReactNode
  error?: boolean
  className?: string
}) {
  return (
    <div className={cn("flex items-baseline justify-between gap-3", className)}>
      <label htmlFor={htmlFor} className={cn("type-footnote text-muted-foreground font-semibold", error && "text-danger")}>
        {label}
      </label>
      {trailing ? (
        <span className="type-caption-1 min-w-0 shrink-0 text-right tabular-nums text-muted-foreground font-normal">{trailing}</span>
      ) : null}
    </div>
  )
}

/**
 * Above-label field composition: label row (8px gap) over the control box.
 * Used by CodeInput; Text fields keep their floating-label anatomy but
 * share `fieldBoxClassName` for the box itself.
 */
export function FieldShell({
  htmlFor,
  label,
  labelTrailing,
  error = false,
  className,
  children,
}: {
  htmlFor?: string
  label: ReactNode
  labelTrailing?: ReactNode
  error?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn("grid gap-2", className)}>
      <FieldLabelRow htmlFor={htmlFor} label={label} trailing={labelTrailing} error={error} />
      {children}
    </div>
  )
}
