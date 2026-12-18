import * as React from "react"
import { cn } from "cn"
import { X } from "lucide-react"

import { fieldBoxClassName, fieldHeights } from "@/components/cashier-ds/field-shell"

/**
 * Text kind of the cashier field system (see FieldShell): the label rests
 * inside the field while empty and floats to the top edge on focus or once a
 * value is present. The box chrome (border, ground, focus ring, error) comes
 * from `fieldBoxClassName`; `grouped` drops the box entirely because the
 * parent card owns the surface and hairlines (inset focus ring instead).
 */
function FloatingInput({
  label,
  id,
  className,
  inputClassName,
  labelClassName,
  error,
  grouped = false,
  flat = false,
  clearable,
  trailing,
  ...props
}: React.ComponentProps<"input"> & {
  label: string
  error?: boolean
  grouped?: boolean
  /** Borderless white box for fields inside a tinted parent card (e.g. amount field). */
  flat?: boolean
  /** Clear-X affordance on filled fields (Figma Text + Text Grouped Filled
   *  masters). Shown by default when filled, not disabled, and no trailing
   *  slot is occupied; pass `clearable={false}` where the Figma form master
   *  hides the slot (e.g. card expiry/name grouped fields). */
  clearable?: boolean
  inputClassName?: string
  labelClassName?: string
  /** Trailing slot at the field right edge (icon, brand chip, suffix text). Reserves right padding automatically. */
  trailing?: React.ReactNode
}) {
  const showClear =
    !props.disabled &&
    !trailing &&
    clearable !== false &&
    typeof props.value === "string" &&
    props.value.length > 0
  const handleClear = () => {
    props.onChange?.({ target: { value: "" } } as unknown as React.ChangeEvent<HTMLInputElement>)
    if (id) document.getElementById(id)?.focus()
  }
  return (
    <div className={cn("relative", className)}>
      <input
        id={id}
        placeholder=" "
        aria-invalid={error || undefined}
        className={cn(
          "peer w-full px-3 pb-1 pt-5 type-callout font-medium tabular-nums text-foreground outline-none placeholder:text-transparent disabled:pointer-events-none disabled:opacity-50",
          grouped ? fieldHeights.grouped : fieldHeights.text,
          grouped && "rounded-none",
          grouped && "px-4",
          fieldBoxClassName({ tone: flat ? "flat" : grouped ? "grouped" : "surface", error, focusPseudo: "focus" }),
          trailing || showClear ? "pr-12" : null,
          inputClassName,
        )}
        {...props}
      />
      <label
        htmlFor={id}
        className={cn(
          // Label sits on the input's text start: grouped fields pad px-4, standalone px-3.
          "pointer-events-none absolute top-1/2 -translate-y-1/2 type-footnote transition-all duration-150",
          grouped ? "left-4" : "left-3",
          error ? "text-danger" : "text-muted-foreground",
          "peer-focus:top-2 peer-focus:translate-y-0 peer-focus:type-caption-2 peer-focus:font-medium",
          error ? "peer-focus:text-danger" : "peer-focus:text-primary",
          "peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:type-caption-2 peer-[:not(:placeholder-shown)]:font-medium",
          error && "peer-[:not(:placeholder-shown)]:text-danger",
          labelClassName,
        )}
      >
        {label}
      </label>
      {trailing ? (
        <span className={cn("absolute top-1/2 flex -translate-y-1/2 items-center", grouped ? "right-4" : "right-3")}>
          {trailing}
        </span>
      ) : showClear ? (
        <span className={cn("absolute top-1/2 flex -translate-y-1/2 items-center", grouped ? "right-4" : "right-3")}>
          <button
            type="button"
            aria-label={`Clear ${label}`}
            onClick={handleClear}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-3 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </span>
      ) : null}
    </div>
  )
}

export { FloatingInput }
