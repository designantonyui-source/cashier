import { useRef, type ReactNode } from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

export type CodeInputProps = {
  id: string
  label?: string
  placeholder?: string
  value: string
  onChange: (value: string) => void
  length?: number
  groupSize?: number
  size?: "default" | "sm"
  autoFocus?: boolean
  error?: boolean
  disabled?: boolean
  surface?: "default" | "card"
  /** Header-row status on the right of the label (e.g. "Valid 2 min" → "Code ready").
   *  Defaults to the BLIK validity/ready pair derived from the digit count. */
  status?: ReactNode
  "aria-describedby"?: string
  className?: string
}

/** Display form for a digit string: grouped with single spaces (`428913` → `428 913`). */
export function formatCodeValue(digits: string, groupSize = 3) {
  const groups: string[] = []
  for (let i = 0; i < digits.length; i += groupSize) groups.push(digits.slice(i, i + groupSize))
  return groups.join(" ")
}

const onlyDigits = (value: string) => value.replace(/\D/g, "")

export function CodeInput({
  id,
  label,
  value,
  onChange,
  length = 6,
  groupSize = 3,
  autoFocus = false,
  error = false,
  disabled = false,
  status,
  surface = "default",
  "aria-describedby": ariaDescribedBy,
  className,
}: CodeInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const digits = onlyDigits(value).slice(0, length)
  const resolvedLabel = label ?? `${length}-digit code`
  const hasDigits = digits.length > 0
  const isComplete = digits.length === length
  const statusId = `${id}-status`

  const handlePasteClick = async () => {
    if (disabled) return
    try {
      if (!navigator.clipboard?.readText) {
        inputRef.current?.focus()
        return
      }
      const text = await navigator.clipboard.readText()
      const extracted = onlyDigits(text).slice(0, length)
      if (!extracted) {
        inputRef.current?.focus()
        return
      }
      onChange(extracted)
      inputRef.current?.focus()
    } catch {
      inputRef.current?.focus()
    }
  }

  const handleClear = () => {
    if (disabled) return
    onChange("")
    inputRef.current?.focus()
  }

  const resolvedStatus =
    status ??
    (isComplete ? (
      <span className="type-positive-status inline-flex items-center gap-1">
        <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
        Code ready
      </span>
    ) : (
      <span className="type-helper-copy">Valid 2 min</span>
    ))

  return (
    <div className={cn("grid w-full gap-2", className)}>
      {/* Label row — field label left, validity/ready status right */}
      <div className="flex h-5 items-center justify-between gap-3">
        <label
          htmlFor={id}
          className={cn("type-field-label", error && "text-danger")}
        >
          {resolvedLabel}
        </label>
        {!disabled ? (
          <span id={statusId} className="shrink-0 tabular-nums">
            {resolvedStatus}
          </span>
        ) : null}
      </div>

      {/* Single formatted field mirroring the amount input geometry. The value
          stays a plain digit string in state; only the display is grouped
          (`428 913`), so typing, backspace and space-containing pastes all
          round-trip through the same handler without losing focus. */}
      <div
        className={cn(
          "flex h-[52px] items-center justify-between gap-3 rounded-control border border-hairline bg-surface-1 px-3.5 transition-[border-color,box-shadow] duration-150 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/12 dark:border-hairline-strong",
          surface === "default" && "bg-well dark:bg-well",
          error && "border-danger/70 focus-within:border-danger focus-within:ring-danger/15 dark:border-danger/60",
          disabled && "pointer-events-none opacity-50",
        )}
        onClick={() => inputRef.current?.focus()}
      >
        <input
          ref={inputRef}
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          size={formatCodeValue("0".repeat(length), groupSize).length}
          data-autofocus={autoFocus ? "" : undefined}
          maxLength={length + Math.floor((length - 1) / groupSize)}
          placeholder={formatCodeValue("0".repeat(length), groupSize)}
          value={formatCodeValue(digits, groupSize)}
          disabled={disabled}
          aria-label={resolvedLabel}
          aria-invalid={error || undefined}
          aria-describedby={[ariaDescribedBy, statusId].filter(Boolean).join(" ") || undefined}
          onPaste={(event) => {
            const pasted = onlyDigits(event.clipboardData.getData("text")).slice(0, length)
            if (pasted) {
              event.preventDefault()
              onChange(pasted)
            }
          }}
          onChange={(event) => {
            onChange(onlyDigits(event.target.value).slice(0, length))
          }}
          className="min-w-0 flex-1 bg-transparent text-[22px] font-bold leading-7 tracking-[0.14em] tabular-nums text-foreground caret-primary outline-none placeholder:text-text-tertiary"
        />
        {!disabled &&
          (hasDigits ? (
            <button
              type="button"
              aria-label="Clear code"
              onClick={handleClear}
              className="inline-flex h-7 shrink-0 items-center rounded px-2 text-[12px] font-medium leading-4 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Clear
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePasteClick}
              className="inline-flex h-7 shrink-0 items-center rounded-full bg-accent-soft px-3 text-[12px] font-semibold leading-4 text-primary-text transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Paste
            </button>
          ))}
      </div>
    </div>
  )
}
