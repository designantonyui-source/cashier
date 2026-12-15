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
          aria-describedby={[ariaDescribedBy, statusId].filter(Boolean).join(" ") || undefined}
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
              className="inline-flex h-7 shrink-0 items-center rounded px-2 type-footnote font-medium text-primary-text transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Paste
            </button>
          ))}
      </div>
    </FieldShell>
  )
}
