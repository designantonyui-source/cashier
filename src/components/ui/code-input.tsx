import { useEffect, useRef, type ReactNode } from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"
import { FieldShell, fieldBoxClassName, fieldHeights } from "@/components/cashier-ds/field-shell"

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
  /** "floating" renders the Figma BLIK entry anatomy: the label rests inside
   *  the field while empty ("6-digit BLIK code") and floats to the top edge
   *  once digits are present (same recipe as FloatingInput). The default keeps
   *  the above-field label row with its validity/ready status. */
  variant?: "default" | "floating"
  /** Header-row status on the right of the label (e.g. "Valid 2 min" → "Code ready").
   *  Defaults to the BLIK validity/ready pair derived from the digit count. */
  status?: ReactNode
  /** Input Hint row under the field (Figma Input set Hint/Show Hint props):
   *  muted by default, danger while `error` (e.g. "Enter the 6-digit code."). */
  hint?: string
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

/** Caret offset in the grouped display for a caret sitting after `digitIndex` digits. */
function formattedCaretPosition(digitIndex: number, groupSize: number) {
  if (digitIndex <= 0 || groupSize <= 0) return Math.max(0, digitIndex)
  return digitIndex + Math.floor((digitIndex - 1) / groupSize)
}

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
  hint,
  variant = "default",
  surface = "default",
  "aria-describedby": ariaDescribedBy,
  className,
}: CodeInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  /* Desired caret (in digit units) for the next render. The display value is
     grouped (`428 913`) while state stays plain digits, so React re-setting
     the value would otherwise teleport the caret to the end after any
     mid-string edit; the effect below restores it from this ref. */
  const pendingCaretRef = useRef<{ digits: string; caretDigits: number } | null>(null)
  const digits = onlyDigits(value).slice(0, length)

  useEffect(() => {
    const pending = pendingCaretRef.current
    if (!pending) return
    pendingCaretRef.current = null
    const input = inputRef.current
    if (!input || document.activeElement !== input) return
    if (onlyDigits(input.value).slice(0, length) !== pending.digits) return
    const position = Math.min(
      formattedCaretPosition(pending.caretDigits, groupSize),
      input.value.length,
    )
    input.setSelectionRange(position, position)
  }, [value, groupSize, length])
  const resolvedLabel = label ?? `${length}-digit code`
  const hasDigits = digits.length > 0
  const isComplete = digits.length === length
  const statusId = `${id}-status`
  const hintId = `${id}-hint`
  const hintRow = hint ? (
    <p id={hintId} className={cn("type-caption-1 px-0.5 font-normal", error ? "text-danger" : "text-muted-foreground")} role={error ? "alert" : undefined}>
      {hint}
    </p>
  ) : null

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
      pendingCaretRef.current = { digits: extracted, caretDigits: extracted.length }
      onChange(extracted)
      inputRef.current?.focus()
    } catch {
      inputRef.current?.focus()
    }
  }

  const handleClear = () => {
    if (disabled) return
    pendingCaretRef.current = { digits: "", caretDigits: 0 }
    onChange("")
    inputRef.current?.focus()
  }

  const resolvedStatus =
    status ??
    (isComplete ? (
      <span className="type-caption-1 inline-flex items-center gap-1 text-success font-medium">
        <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
        Code ready
      </span>
    ) : (
      <span className="type-caption-1 text-muted-foreground font-normal">Valid 2 min</span>
    ))

  if (variant === "floating") {
    // Figma BLIK entry anatomy (FloatingInput recipe): the label rests inside
    // the field while empty and floats to the top edge on focus/value; the
    // Paste/Clear action stays vertically centred at the right edge. Digit
    // grouping, caret restore, and paste/clear handling mirror the default
    // variant below.
    return (
      <div className={cn("grid w-full gap-1", className)}>
        <div className="relative">
        <input
          ref={inputRef}
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          size={formatCodeValue("0".repeat(length), groupSize).length}
          data-autofocus={autoFocus ? "" : undefined}
          maxLength={length + Math.floor((length - 1) / groupSize)}
          placeholder=" "
          value={formatCodeValue(digits, groupSize)}
          disabled={disabled}
          aria-label={resolvedLabel}
          aria-invalid={error || undefined}
          aria-describedby={[ariaDescribedBy, hint ? hintId : undefined].filter(Boolean).join(" ") || undefined}
          onPaste={(event) => {
            const pasted = onlyDigits(event.clipboardData.getData("text"))
            if (!pasted) return
            event.preventDefault()
            const input = event.currentTarget
            const startDigits = onlyDigits(
              formatCodeValue(digits, groupSize).slice(0, input.selectionStart ?? 0),
            ).length
            const endDigits = onlyDigits(
              formatCodeValue(digits, groupSize).slice(0, input.selectionEnd ?? startDigits),
            ).length
            const next = (digits.slice(0, startDigits) + pasted + digits.slice(endDigits)).slice(0, length)
            pendingCaretRef.current = {
              digits: next,
              caretDigits: Math.min(startDigits + pasted.length, next.length),
            }
            onChange(next)
          }}
          onChange={(event) => {
            const raw = event.target.value
            const rawDigits = onlyDigits(raw)
            const prevFormatted = formatCodeValue(digits, groupSize)
            if (rawDigits === digits && digits.length > 0 && raw.length < prevFormatted.length) {
              const caret = event.target.selectionStart ?? raw.length
              const before = onlyDigits(raw.slice(0, caret)).length
              const isForwardDelete =
                "nativeEvent" in event &&
                event.nativeEvent instanceof InputEvent &&
                event.nativeEvent.inputType === "deleteContentForward"
              const index = isForwardDelete ? before : before - 1
              if (index >= 0 && index < digits.length) {
                const next = digits.slice(0, index) + digits.slice(index + 1)
                pendingCaretRef.current = { digits: next, caretDigits: index }
                onChange(next)
                return
              }
            }
            const next = rawDigits.slice(0, length)
            const caretRaw = event.target.selectionStart ?? raw.length
            pendingCaretRef.current = {
              digits: next,
              caretDigits: Math.min(onlyDigits(raw.slice(0, caretRaw)).length, next.length),
            }
            onChange(next)
          }}
          className={cn(
            "peer w-full px-3 pb-1 pt-5 type-callout font-numeric font-medium tabular-nums text-foreground caret-primary outline-none placeholder:text-transparent disabled:pointer-events-none disabled:opacity-50",
            fieldHeights.text,
            fieldBoxClassName({ tone: surface === "card" ? "flat" : "well", error, disabled, focusPseudo: "focus" }),
            !disabled && "pr-16",
            "focus:border-2 focus:border-primary",
          )}
        />
        <label
          htmlFor={id}
          className={cn(
            "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 type-footnote transition-all duration-150",
            error ? "text-danger" : "text-muted-foreground",
            "peer-focus:top-2 peer-focus:translate-y-0 peer-focus:type-caption-2 peer-focus:font-medium",
            error ? "peer-focus:text-danger" : "peer-focus:text-primary",
            "peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:type-caption-2 peer-[:not(:placeholder-shown)]:font-medium",
            error && "peer-[:not(:placeholder-shown)]:text-danger",
          )}
        >
          {resolvedLabel}
        </label>
        {!disabled ? (
          <span className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center">
            {hasDigits ? (
              <button
                type="button"
                aria-label="Clear code"
                onClick={handleClear}
                className="inline-flex h-7 shrink-0 items-center rounded px-2 type-footnote font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Clear
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePasteClick}
                className="inline-flex h-7 shrink-0 items-center rounded px-2 type-footnote font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Paste
              </button>
            )}
          </span>
        ) : null}
        </div>
        {hintRow}
      </div>
    )
  }

  return (
    <FieldShell
      htmlFor={id}
      label={resolvedLabel}
      labelTrailing={
        disabled ? undefined : (
          <span id={statusId} className="shrink-0 tabular-nums">
            {resolvedStatus}
          </span>
        )
      }
      error={error}
      className={cn("w-full", className)}
    >
      {/* Single formatted field on the shared FieldShell box (56px text
          rung, like every other standalone field). The value stays a plain digit
          string in state; only the display is grouped (`428 913`), so typing,
          backspace and space-containing pastes all round-trip through the
          same handler without losing focus or caret position. */}
      <div
        className={cn(
          "flex items-center justify-between gap-3 px-3",
          fieldHeights.text,
          fieldBoxClassName({ tone: surface === "card" ? "surface" : "well", error, disabled }),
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
          aria-describedby={[ariaDescribedBy, statusId, hint ? hintId : undefined].filter(Boolean).join(" ") || undefined}
          onPaste={(event) => {
            const pasted = onlyDigits(event.clipboardData.getData("text"))
            if (!pasted) return
            event.preventDefault()
            /* Insert the pasted digits at the caret (replacing any selection)
               instead of replacing the whole value, then clamp to length. */
            const input = event.currentTarget
            const startDigits = onlyDigits(
              formatCodeValue(digits, groupSize).slice(0, input.selectionStart ?? 0),
            ).length
            const endDigits = onlyDigits(
              formatCodeValue(digits, groupSize).slice(0, input.selectionEnd ?? startDigits),
            ).length
            const next = (digits.slice(0, startDigits) + pasted + digits.slice(endDigits)).slice(0, length)
            pendingCaretRef.current = {
              digits: next,
              caretDigits: Math.min(startDigits + pasted.length, next.length),
            }
            onChange(next)
          }}
          onChange={(event) => {
            const raw = event.target.value
            const rawDigits = onlyDigits(raw)
            const prevFormatted = formatCodeValue(digits, groupSize)
            /* Backspace/Delete on the group separator itself: the browser
               removed only the space, leaving the digit string unchanged.
               Treat it as deleting the digit on the caret side of the space
               (before it for Backspace, after it for forward-Delete) so the
               boundary never becomes a dead key. */
            if (rawDigits === digits && digits.length > 0 && raw.length < prevFormatted.length) {
              const caret = event.target.selectionStart ?? raw.length
              const before = onlyDigits(raw.slice(0, caret)).length
              const isForwardDelete =
                "nativeEvent" in event &&
                event.nativeEvent instanceof InputEvent &&
                event.nativeEvent.inputType === "deleteContentForward"
              const index = isForwardDelete ? before : before - 1
              if (index >= 0 && index < digits.length) {
                const next = digits.slice(0, index) + digits.slice(index + 1)
                pendingCaretRef.current = { digits: next, caretDigits: index }
                onChange(next)
                return
              }
            }
            const next = rawDigits.slice(0, length)
            const caretRaw = event.target.selectionStart ?? raw.length
            pendingCaretRef.current = {
              digits: next,
              caretDigits: Math.min(onlyDigits(raw.slice(0, caretRaw)).length, next.length),
            }
            onChange(next)
          }}
          className="min-w-0 flex-1 bg-transparent type-callout font-numeric font-medium tabular-nums text-foreground caret-primary outline-none placeholder:text-text-tertiary"
        />
        {!disabled &&
          (hasDigits ? (
            <button
              type="button"
              aria-label="Clear code"
              onClick={handleClear}
              className="inline-flex h-7 shrink-0 items-center rounded px-2 type-footnote font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Clear
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePasteClick}
              className="inline-flex h-7 shrink-0 items-center rounded px-2 type-footnote font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Paste
            </button>
          ))}
      </div>
      {hintRow}
    </FieldShell>
  )
}
