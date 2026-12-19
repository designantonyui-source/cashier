import { cva, type VariantProps } from "class-variance-authority"
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Delete,
  Eye,
  EyeOff,
  Gift,
  Info,
  Landmark,
  Loader2,
  Lock,
  MessageCircleQuestionMark,
  Plus,
  Sparkles,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react"
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type Ref,
} from "react"
import { createPortal } from "react-dom"

import { cn } from "@/lib/utils"
import { FloatingInput } from "@/components/ui/floating-input"
import { fieldBoxClassName } from "./field-shell"
import { currencyExponent, formatNumber, normalizeAmountInput } from "./money"

const CashierSurfaceContext = createContext<HTMLElement | null>(null)

/* -------------------------------------------------------------------------- */
/* Surfaces and chrome                                                        */
/* -------------------------------------------------------------------------- */

export function CashierSurface({
  children,
  showGlow = false,
  className,
  label = "Cashier",
}: {
  children: ReactNode
  showGlow?: boolean
  className?: string
  label?: string
}) {
  const [surfaceEl, setSurfaceEl] = useState<HTMLElement | null>(null)
  return (
    <CashierSurfaceContext.Provider value={surfaceEl}>
      <section
        ref={setSurfaceEl}
        data-cashier-surface=""
        aria-label={label}
        style={showGlow ? { backgroundImage: "var(--surface-glow)" } : undefined}
        className={cn(
          "relative flex h-[760px] w-full max-w-[420px] flex-col overflow-hidden rounded-sheet bg-background bg-no-repeat text-foreground shadow-[var(--surface-shadow)] dark:ring-1 dark:ring-hairline",
          className,
        )}
      >
        {children}
      </section>
    </CashierSurfaceContext.Provider>
  )
}

export function IconButton({
  label,
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button"
      data-icon-button=""
      aria-label={label}
      className={cn(
        "relative flex size-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface-1 text-foreground/80 transition-[background-color,box-shadow,color,transform] duration-150 before:absolute before:-inset-1 before:content-[''] hover:bg-surface-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-95 disabled:pointer-events-none disabled:opacity-40 dark:border dark:border-hairline dark:bg-transparent dark:hover:border-hairline-strong dark:hover:bg-foreground/[0.04]",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function CashierHeader({
  title,
  titleBadge,
  titleVisual,
  subtitle,
  subtitleHidden = false,
  onBack,
  onClose,
  leading,
  trailing,
  seamless = false,
  titleRef,
  className,
}: {
  title: string
  titleBadge?: ReactNode
  /** Replaces the visible title text with a brand wordmark; the string title stays for screen readers. */
  titleVisual?: ReactNode
  subtitle?: ReactNode
  onBack?: () => void
  onClose?: () => void
  leading?: ReactNode
  trailing?: ReactNode
  /**
   * Keeps the subtitle row in the layout but visually hidden. Use it for headers
   * that reveal a subtitle on scroll: the header height never changes, so the
   * content below it does not shift, and the title glides instead of snapping.
   */
  subtitleHidden?: boolean
  /** Hides the bottom divider and backdrop fill while at rest over the Home Hub glow. */
  seamless?: boolean
  /** Focus target for screen changes: callers focus the title so keyboard
   * users are not dropped back to the document root on a pushed screen. */
  titleRef?: Ref<HTMLHeadingElement>
  className?: string
}) {
  // Keep Close pinned on the trailing side across every screen so it never
  // jumps left/right between hub, pushed forms, and settled status views.
  const closeOnRight = Boolean(onClose)
  const showLeft = Boolean(onBack || leading)
  return (
    <header
      className={cn(
        "relative z-10 flex shrink-0 items-center justify-between border-b px-5 transition-[background-color,border-color,box-shadow] duration-150",
        // One height for every header — logo or text title, subtitle or not
        // (Figma Cashier Header: all variants 64px) — so screens never shift
        // when the subtitle row appears or hides.
        "h-16",
        seamless
          ? "border-transparent bg-transparent"
          : "border-hairline bg-background/85 backdrop-blur-xl",
        className,
      )}
    >
      {showLeft ? (
        <div className="relative z-10 flex shrink-0 items-center gap-2">
          {onBack ? (
            <IconButton label="Go back" onClick={onBack}>
              <ChevronLeft className="size-5" aria-hidden="true" />
            </IconButton>
          ) : null}
          {leading}
          {!closeOnRight && onClose ? (
            <IconButton label="Close" onClick={onClose}>
              <X className="size-[15px]" aria-hidden="true" />
            </IconButton>
          ) : null}
        </div>
      ) : (
        <span className="size-9 shrink-0" aria-hidden="true" />
      )}
      <div
        className={cn(
          "pointer-events-none absolute left-1/2 top-1/2 flex max-w-[calc(100%-6.5rem)] -translate-x-1/2 flex-col items-center text-center transition-transform duration-150 ease-out motion-reduce:transition-none",
          // The subtitle row (4px gap + 16px line) always occupies space. While it
          // is hidden the stack drops by half of that row so the title sits in the
          // optical centre of the header, level with the icon buttons.
          subtitleHidden ? "-translate-y-[calc(50%-10px)]" : "-translate-y-1/2",
        )}
      >
        <div className="inline-flex max-w-full items-center justify-center gap-1.5">
          {titleBadge ? (
            <span
              className="inline-flex h-6 w-[38px] shrink-0 items-center justify-center [&>*]:origin-center [&>*]:scale-[0.82]"
              aria-hidden="true"
            >
              {titleBadge}
            </span>
          ) : null}
          <h1
            ref={titleRef}
            tabIndex={titleRef ? -1 : undefined}
            className={cn(
              titleVisual
                ? "flex items-center justify-center leading-none"
                : "type-headline max-w-full truncate font-semibold",
              titleRef && "outline-none",
            )}
          >
            {titleVisual ? (
              <span className="inline-flex min-h-7 items-center justify-center">
                <span className="sr-only">{title}</span>
                {titleVisual}
              </span>
            ) : (
              title
            )}
          </h1>
        </div>
        {subtitle ? (
          <div
            inert={subtitleHidden || undefined}
            className={cn(
              "mt-1 h-4 max-w-full truncate type-caption-1 tabular-nums text-muted-foreground transition-opacity duration-150 motion-reduce:transition-none",
              subtitleHidden ? "pointer-events-none opacity-0" : "pointer-events-auto opacity-100",
            )}
          >
            {subtitle}
          </div>
        ) : null}
      </div>
      {(trailing || closeOnRight) && (
        <div className="relative z-10 flex shrink-0 items-center gap-2">
          {trailing}
          {closeOnRight && onClose ? (
            <IconButton label="Close" onClick={onClose}>
              <X className="size-[15px]" aria-hidden="true" />
            </IconButton>
          ) : null}
        </div>
      )}
    </header>
  )
}

export function CashierSheet({
  open,
  title,
  description,
  headerContent,
  headerRight,
  headerBackground,
  headerSeamless = false,
  titleAlign = "left",
  onClose,
  children,
  footer,
  compact = false,
  className,
}: {
  open: boolean
  title: string
  /** Optional helper line rendered cleanly inside the sheet header directly under the title. */
  description?: ReactNode
  headerContent?: ReactNode
  headerRight?: ReactNode
  headerBackground?: string
  /** Drop the header bottom hairline (Figma Cashier Header Seamless=True,
   *  e.g. the Quick Deposit Sheet centered payment-mark header). */
  headerSeamless?: boolean
  titleAlign?: "left" | "center"
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
  /** Opt out of the iOS-detent minimum height for intentionally tiny sheets (confirmations). */
  compact?: boolean
  className?: string
}) {
  const surfaceEl = useContext(CashierSurfaceContext)
  const dialogRef = useRef<HTMLDivElement>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return

    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const dialog = dialogRef.current
    const getFocusable = () =>
      Array.from(
        dialog?.querySelectorAll<HTMLElement>(
          "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])",
        ) ?? [],
      )

    const autofocusEl = dialog?.querySelector<HTMLElement>("[data-autofocus]:not([disabled])")
    if (autofocusEl) {
      autofocusEl.focus({ preventScroll: true })
    } else {
      getFocusable()[0]?.focus()
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      event.preventDefault()
      onCloseRef.current()
    }

    document.addEventListener("keydown", handleEscape)
    return () => {
      document.removeEventListener("keydown", handleEscape)
      previous?.focus()
    }
  }, [open])

  if (!open) return null

  const getFocusable = () =>
    Array.from(
      dialogRef.current?.querySelectorAll<HTMLElement>(
        "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])",
      ) ?? [],
    )

  const trapFocus = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return

    const focusable = getFocusable()
    if (focusable.length === 0) return

    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const content = (
    <div className="absolute inset-0 z-30 flex flex-col justify-end">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-bg-scrim backdrop-blur-[3px] transition-opacity duration-300"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onKeyDown={trapFocus}
        className={cn(
          "relative z-10 flex max-h-[86%] flex-col overflow-hidden rounded-t-sheet border-t border-hairline bg-surface-1 shadow-[var(--shadow-sheet)] animate-in slide-in-from-bottom-6 duration-300 ease-out motion-reduce:animate-none dark:border-t dark:border-hairline-strong",
          // iOS-style detents: content sheets never collapse below the medium
          // detent, so a one-row list still reads as an intentional surface.
          compact ? "min-h-0" : "min-h-[var(--sheet-min-h,46%)]",
          className,
        )}
      >
        {headerBackground ? (
          <span
            aria-hidden="true"
            style={{ backgroundImage: headerBackground }}
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 rounded-t-sheet",
              // Stretch the tint behind hero headers (taller than the 56px title bar).
              titleAlign === "center" && headerContent ? "h-20" : "h-16",
            )}
          />
        ) : null}
        {titleAlign === "center" ? (
          <div
            className={cn(
              "relative z-[1] flex shrink-0 items-center px-5",
              // Content lockups (e.g. the repeat-sheet card chip) get a hero header
              // with breathing room above the mark; plain titles keep the 56px bar.
              headerContent ? "pt-5 pb-1" : "h-14",
              !headerBackground && !headerSeamless && "border-b border-hairline",
            )}
          >
            <div className="relative flex w-full items-center justify-center">
              {headerContent ? (
                <div className="flex max-w-[calc(100%-5.5rem)] items-center justify-center">
                  {headerContent}
                </div>
              ) : (
                <h2 className="type-headline max-w-[calc(100%-5.5rem)] truncate text-center font-semibold">
                  {title}
                </h2>
              )}
              <IconButton
                label={`Close ${title}`}
                onClick={onClose}
                className={cn(
                  "absolute right-0",
                  headerContent ? "-top-1.5" : "top-1/2 -translate-y-1/2",
                  headerBackground && "bg-surface-1 dark:bg-surface-2",
                )}
              >
                <X className="size-[15px]" aria-hidden="true" />
              </IconButton>
            </div>
          </div>
        ) : (
          <div
            className={cn(
              "relative z-[1] flex shrink-0 justify-between gap-3 px-5",
              description ? "items-start py-3" : "h-14 items-center",
              !headerBackground && !headerSeamless && "border-b border-hairline",
            )}
          >
            {headerContent ? (
              <div className="flex min-w-0 flex-1 items-center">{headerContent}</div>
            ) : (
              <div className="min-w-0 flex-1">
                <h2 className="type-title-3 truncate font-semibold">{title}</h2>
                {description ? (
                  <p className="type-footnote mt-0.5 text-pretty text-muted-foreground font-normal">{description}</p>
                ) : null}
              </div>
            )}
            <div className="flex shrink-0 items-center gap-2">
              {headerRight}
              <IconButton
                label={`Close ${title}`}
                onClick={onClose}
                className={cn(
                  headerBackground && "bg-surface-1 dark:bg-surface-2",
                )}
              >
                <X className="size-[15px]" aria-hidden="true" />
              </IconButton>
            </div>
          </div>
        )}
        <div
          className={cn(
            "relative z-[1] min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-5",
            titleAlign === "center" && headerContent ? "pt-3" : "pt-4",
            footer ? "pb-5" : "pb-6",
          )}
        >
          {children}
        </div>
        {footer ? (
          <div className="relative z-[1] shrink-0 border-t border-hairline bg-surface-1 px-5 pt-4 pb-5">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  )

  return surfaceEl ? createPortal(content, surfaceEl) : content
}

/* -------------------------------------------------------------------------- */
/* Actions                                                                    */
/* -------------------------------------------------------------------------- */

const actionButtonVariants = cva(
  "inline-flex items-center justify-center rounded-[var(--radius-button,999px)] transition-[background-color,color,transform,opacity] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.985] disabled:pointer-events-none disabled:bg-[var(--button-bg-disabled)] disabled:text-text-tertiary",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--button-bg-primary)] font-medium text-[var(--button-text-primary)] hover:bg-[var(--button-bg-primary-hover)] active:bg-[var(--button-bg-primary-hover)]",
        secondary:
          "bg-[var(--button-bg-secondary)] font-medium text-[var(--button-text-secondary)] hover:bg-[var(--button-bg-secondary-hover)] dark:ring-1 dark:ring-hairline",
        support:
          "bg-white font-medium text-[var(--button-text-secondary)] ring-1 ring-hairline hover:bg-[var(--button-bg-secondary)] dark:bg-[var(--button-bg-secondary)] dark:hover:bg-[var(--button-bg-secondary-hover)] dark:ring-hairline",
        ghost:
          "bg-surface-1/80 font-medium text-foreground ring-1 ring-hairline hover:bg-surface-2 dark:bg-surface-2/60 dark:hover:bg-surface-2",
        danger: "bg-danger-surface font-medium text-danger hover:bg-danger/20",
      },
      size: {
        lg: "h-[50px] gap-2 px-5 type-callout",
        md: "h-11 gap-2 px-4 type-subheadline",
        sm: "h-9 gap-1.5 px-3 type-footnote",
      },
      fullWidth: {
        true: "w-full",
        false: "w-auto",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "lg",
      fullWidth: true,
    },
  },
)

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof actionButtonVariants> & {
    loading?: boolean
    loadingLabel?: string
    leadingIcon?: ReactNode
    trailingIcon?: ReactNode
  }

export function ActionButton({
  className,
  variant,
  size,
  fullWidth,
  loading = false,
  loadingLabel = "Processing…",
  leadingIcon,
  trailingIcon,
  children,
  disabled,
  ...props
}: ActionButtonProps) {
  const resolvedSize = size ?? "lg"
  const iconSlotClass = cn(
    "flex shrink-0 items-center justify-center [&>svg]:size-full",
    resolvedSize === "lg" ? "size-5" : resolvedSize === "md" ? "size-[18px]" : "size-4",
  )
  return (
    <button
      type="button"
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={cn(actionButtonVariants({ variant, size: resolvedSize, fullWidth }), className)}
      {...props}
    >
      {loading ? (
        <>
          <span className={iconSlotClass}>
            <Loader2 className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
          </span>
          <span>{loadingLabel}</span>
        </>
      ) : (
        <>
          {leadingIcon ? <span className={iconSlotClass}>{leadingIcon}</span> : null}
          {children}
          {trailingIcon ? <span className={iconSlotClass}>{trailingIcon}</span> : null}
        </>
      )}
    </button>
  )
}

/**
 * Standardized support trigger with consistent icon and hierarchy across all flows.
 * Defaults to `50px` (`size="lg"`) to match stacked `ActionButton` pills, with
 * `size="md"` (`44px`) and `size="sm"` (`36px`) for inline or paired utility rows.
 */
export function SupportButton({
  label = "Contact support",
  variant = "secondary",
  size,
  className,
  ...props
}: Omit<ActionButtonProps, "children" | "leadingIcon"> & {
  label?: string
}) {
  const resolvedSize = size ?? "lg"
  const resolvedVariant = variant === "secondary" ? "support" : variant
  return (
    <ActionButton
      variant={resolvedVariant}
      size={resolvedSize}
      leadingIcon={<MessageCircleQuestionMark aria-hidden="true" />}
      className={className}
      {...props}
    >
      <span>{label}</span>
    </ActionButton>
  )
}

/**
 * Brand-compliant Apple Pay & Google Pay express checkout buttons (Figma
 * `Express Pay Button`: Provider × State, 50px capsule, radius/999).
 * Both words ride Body/Callout Semibold (16px/21, tracking normal) for either
 * provider; the Apple glyph is a 13×16 mark optically lifted 2px in an 18px
 * wrapper, the Google G is 17px multicolor. Uses solid black in Light mode
 * and solid white in Dark mode per Apple Pay HIG and Google Pay brand
 * guidelines. Disabled: surface-3 ground, secondary text, Apple glyph
 * retinted with the text (`fill-current`), Google mark unchanged.
 */
export function ExpressPayButton({
  provider,
  disabled,
  className,
  ...props
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  provider: "applepay" | "googlepay"
}) {
  const isApple = provider === "applepay"
  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={isApple ? "Pay with Apple Pay" : "Pay with Google Pay"}
      className={cn(
        "inline-flex h-[50px] w-full items-center justify-center gap-1.5 rounded-full px-5 font-medium transition-[background-color,color,transform,opacity] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.985]",
        "bg-[#000000] text-[#FFFFFF] hover:bg-[#1A1A1A] active:bg-[#1A1A1A]",
        "dark:bg-[#FFFFFF] dark:text-[#000000] dark:hover:bg-[#EAEAEA] dark:active:bg-[#EAEAEA]",
        "disabled:pointer-events-none disabled:bg-surface-3 disabled:text-muted-foreground disabled:dark:bg-surface-3 disabled:dark:text-muted-foreground",
        className,
      )}
      {...props}
    >
      {isApple ? (
        <span className="type-callout inline-flex items-center gap-1.5 font-semibold">
          <span>Pay with</span>
          <span className="inline-flex items-center gap-[2px]">
            <span className="inline-flex h-[18px] items-start pb-[2px]">
              <svg
                aria-hidden="true"
                viewBox="0 0 14 17"
                className="h-[16px] w-[13px] fill-current"
              >
                <path d="M11.67 9.02c-.02-1.88 1.54-2.79 1.61-2.83-.88-1.29-2.25-1.46-2.73-1.48-1.15-.12-2.27.69-2.86.69-.59 0-1.49-.67-2.46-.65-1.25.02-2.41.74-3.06 1.87-1.32 2.29-.34 5.66.93 7.51.63.91 1.37 1.92 2.34 1.88.94-.04 1.3-.6 2.44-.6 1.13 0 1.46.6 2.45.58 1.02-.02 1.66-.92 2.27-1.83.72-1.05 1.01-2.08 1.03-2.13-.02-.01-1.95-.75-1.96-3.01ZM9.8 3.47c.52-.63.87-1.5.77-2.38-.75.03-1.66.5-2.19 1.13-.47.55-.89 1.44-.78 2.29.84.07 1.69-.42 2.2-1.04Z" />
              </svg>
            </span>
            <span>Pay</span>
          </span>
        </span>
      ) : (
        <span className="type-callout inline-flex items-center gap-1.5 font-semibold">
          <span>Pay with</span>
          <span className="inline-flex items-center gap-[3px]">
            <svg aria-hidden="true" viewBox="0 0 18 18" className="size-[17px]">
              <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62Z" />
              <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.33-1.58-5.04-3.71H.96v2.33A9 9 0 0 0 9 18Z" />
              <path fill="#FBBC05" d="M3.96 10.71A5.41 5.41 0 0 1 3.68 9c0-.59.1-1.17.28-1.71V4.96H.96a9 9 0 0 0 0 8.08l3-2.33Z" />
              <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.96l3 2.33C4.67 5.16 6.66 3.58 9 3.58Z" />
            </svg>
            <span>Pay</span>
          </span>
        </span>
      )}
    </button>
  )
}

/* -------------------------------------------------------------------------- */
/* Amount entry and money anatomy                                             */
/* -------------------------------------------------------------------------- */

/**
 * Splits a formatted money string into sign, currency prefix, whole digits,
 * fractional digits, and trailing currency code so every money surface shares
 * one disciplined hierarchy (whole > decimal > code) and uses a true minus `−`.
 */
function parseMoneyParts(raw: string) {
  const trimmed = raw.trim()
  const match = /^([+\-\u2212]?)([^\d+\-\u2212]*)([\d\s\u00a0\u202f]+(?:[.,]\d+)?)([^\d]*)$/.exec(trimmed)
  if (!match) return null

  const [, rawSign = "", rawPrefix = "", numeric = "", rawSuffix = ""] = match
  const sign = rawSign === "-" ? "\u2212" : rawSign
  const prefix = rawPrefix.trim()
  const suffix = rawSuffix.trim()

  // Split integer vs decimal at the final `,` or `.` when 1–2 fractional digits follow
  const decMatch = /^([\d\s\u00a0\u202f]+)([.,]\d{1,4})$/.exec(numeric.trim())
  const whole = decMatch ? decMatch[1] : numeric.trim()
  const fraction = decMatch ? decMatch[2] : ""

  return { sign, prefix, whole, fraction, suffix }
}

/**
 * Inline text link with a trailing chevron (Figma `Link Button` set):
 * both tones render in primary-text (one unified link color — Accent/Ink
 * kept as props for API/specimen structure); Sm = footnote, Md = subheadline;
 * Direction Down optionally rotates when expanded (disclosure buttons).
 */
export function LinkButton({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- tone kept for API compatibility; both tones render primary-text
  tone = "accent",
  size = "sm",
  direction = "right",
  rotated = false,
  disabled = false,
  className,
  children,
  ...props
}: {
  tone?: "accent" | "ink"
  size?: "sm" | "md"
  direction?: "right" | "down"
  rotated?: boolean
  disabled?: boolean
  className?: string
  children: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const Icon = direction === "down" ? ChevronDown : ChevronRight
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        "inline-flex items-center gap-1 rounded transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-45 hover:opacity-80",
        size === "sm" ? "py-[3px] type-footnote font-semibold" : "py-1 type-subheadline font-semibold",
        "text-primary-text",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <Icon className={cn(size === "sm" ? "size-3.5" : "size-4", direction === "down" && rotated && "rotate-180")} aria-hidden="true" />
    </button>
  )
}

export function MoneyText({
  value,
  size = "card",
  muted = false,
  inheritColor = false,
  quietDecimals,
  className,
}: {
  value: string
  size?: "display" | "hero" | "title2" | "card" | "inline"
  muted?: boolean
  /** Keeps sign, whole, decimal, and suffix inheriting the parent color (e.g. green deposit / struck-through failed). */
  inheritColor?: boolean
  quietDecimals?: boolean
  className?: string
}) {
  const parts = parseMoneyParts(value)
  const softenDecimals = quietDecimals ?? (size === "display" || size === "hero")

  const sizeClass =
    size === "display" || size === "hero"
      ? "type-large-title font-numeric font-bold tabular-nums"
      : size === "title2"
        ? "type-title-2 font-numeric font-bold tabular-nums"
        : size === "card"
          ? "type-callout font-numeric font-semibold tabular-nums"
          : "type-subheadline font-numeric font-semibold tabular-nums"

  const toneClass = muted ? "text-text-tertiary" : inheritColor ? "" : "text-foreground"

  if (!parts) {
    return <span className={cn(sizeClass, toneClass, className)}>{value}</span>
  }

  const decimalClass =
    muted
      ? ""
      : softenDecimals
        ? size === "hero" || size === "display"
          ? inheritColor
            ? "opacity-65"
            : "text-money-secondary"
          : inheritColor
            ? "type-money-fraction-sm font-medium opacity-65"
            : "type-money-fraction-sm font-medium text-text-tertiary"
        : ""

  const currencyScale =
    size === "display" || size === "hero"
      ? "type-money-currency-xl font-semibold"
      : size === "card"
        ? "type-money-currency-card"
        : "type-money-currency-inline"

  const currencyTone = muted
    ? "text-text-tertiary"
    : inheritColor
      ? "opacity-70"
      : size === "display" || size === "hero"
        ? "text-money-secondary"
        : "text-muted-foreground"

  return (
    <span className={cn("inline-flex items-baseline whitespace-nowrap", sizeClass, toneClass, className)}>
      {parts.sign ? <span className="mr-[0.04em]">{parts.sign}</span> : null}
      {parts.prefix ? (
        <span className={cn("mr-[0.08em] font-medium", currencyScale, currencyTone)}>
          {parts.prefix}
        </span>
      ) : null}
      <span>{parts.whole}</span>
      {parts.fraction ? <span className={decimalClass}>{parts.fraction}</span> : null}
      {parts.suffix ? (
        <span className={cn(size === "hero" || size === "display" ? "ml-[0.18em]" : "ml-[0.2em]", "font-medium", currencyScale, currencyTone)}>
          {parts.suffix}
        </span>
      ) : null}
    </span>
  )
}

export function AmountDisplay({
  value,
  muted = false,
  label = "Amount",
  input,
  subline,
  className,
}: {
  value: string
  muted?: boolean
  label?: string
  input?: ReactNode
  /** Glanceable secondary line under the amount, e.g. the fee-inclusive total. */
  subline?: ReactNode
  className?: string
}) {
  // Interactive displays (with an input overlay) get a padded, large-radius
  // container so the keyboard-focus ring clears the display glyphs instead
  // of cutting through them. Read-only receipt displays stay unpadded.
  return (
    <div
      className={cn(
        "relative min-w-0",
        input &&
          "rounded-control px-4 py-3 ring-1 ring-hairline focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-4 focus-within:ring-offset-background",
        className,
      )}
    >
      <p aria-live="polite" aria-atomic="true">
        <MoneyText value={value} size="display" muted={muted} />
      </p>
      {subline ? (
        <p className="type-caption-1 mt-1.5 text-muted-foreground font-normal">{subline}</p>
      ) : null}
      <span className="sr-only">{label}</span>
      {input}
    </div>
  )
}

export function AmountKeypad({
  onDigit,
  onDecimal,
  onBackspace,
  disabled = false,
  /** Label for the decimal key; matches the locale's decimal separator. */
  decimalLabel = ".",
  /** Shorter 44px rows for tight sheet footers (repeat-sheet editing). */
  compact = false,
  className,
}: {
  onDigit: (digit: string) => void
  onDecimal: () => void
  onBackspace: () => void
  disabled?: boolean
  decimalLabel?: string
  compact?: boolean
  className?: string
}) {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "backspace"] as const

  return (
    <div role="group" aria-label="Amount keypad" className={cn("grid grid-cols-3 gap-1", className)}>
      {keys.map((key) =>
        key === "backspace" ? (
          <button
            key={key}
            type="button"
            aria-label="Delete last digit"
            disabled={disabled}
            onMouseDown={(event) => event.preventDefault()}
            onClick={onBackspace}
            className={cn("flex items-center justify-center rounded-control text-foreground transition-colors hover:bg-surface-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:bg-surface-2 disabled:pointer-events-none disabled:opacity-40", compact ? "h-11" : "h-14")}
          >
            <Delete className="size-6" aria-hidden="true" />
          </button>
        ) : (
          <button
            key={key}
            type="button"
            aria-label={key === "." ? "Decimal separator" : key}
            disabled={disabled}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => (key === "." ? onDecimal() : onDigit(key))}
            className={cn("flex items-center justify-center rounded-control type-title-1 font-numeric font-bold tabular-nums text-foreground transition-colors hover:bg-surface-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:bg-surface-2 disabled:pointer-events-none disabled:opacity-40", compact ? "h-11" : "h-14")}
          >
            {key === "." ? decimalLabel : key}
          </button>
        ),
      )}
    </div>
  )
}

export function CurrencyAmountField({
  id,
  label,
  value,
  currency,
  locale = "pl-PL",
  error = false,
  flat = false,
  /** Keep the raw typed text even when blurred (keypad-driven editing: grouping must not appear/disappear while digits are appended). */
  ungrouped = false,
  describedBy,
  onChange,
  onFocus,
  onBlur,
  disabled,
}: {
  id: string
  label: string
  value: string
  currency: string
  locale?: string
  error?: boolean
  /** Borderless white box for amount fields inside a tinted Amount Card. */
  flat?: boolean
  describedBy?: string
  onChange: (value: string) => void
  onFocus?: () => void
  onBlur?: () => void
  disabled?: boolean
  ungrouped?: boolean
}) {
  // Group thousands on blur, not while typing, so the caret stays stable and
  // the field matches the receipt and CTA formatting (`5 000`, not `5000`).
  const [focused, setFocused] = useState(false)
  const numericValue = Number(value)
  const typedDecimals = (value.split(".")[1] ?? "").length
  const displayValue = focused || ungrouped || !value || !Number.isFinite(numericValue)
    ? value
    : new Intl.NumberFormat(locale, {
        useGrouping: true,
        minimumFractionDigits: typedDecimals,
        maximumFractionDigits: Math.max(typedDecimals, 2),
      }).format(numericValue)

  return (
    <FloatingInput
      id={id}
      label={label}
      aria-label={`${label}, in ${currency}`}
      inputMode="decimal"
      autoComplete="off"
      error={error}
      aria-invalid={error}
      aria-describedby={describedBy}
      value={displayValue}
      onFocus={() => {
        setFocused(true)
        onFocus?.()
      }}
      onBlur={() => {
        setFocused(false)
        onBlur?.()
      }}
      disabled={disabled}
      onChange={(event) =>
        onChange(normalizeAmountInput(event.target.value, locale, currencyExponent(currency)))
      }
      flat={flat}
      inputClassName="h-14 pt-5 type-title-2 font-numeric font-bold tabular-nums"
      trailing={
        <span
          className="pointer-events-none type-footnote font-numeric font-medium text-muted-foreground tabular-nums"
          aria-hidden="true"
        >
          {currency}
        </span>
      }
    />
  )
}

export function QuickAmounts({
  amounts,
  format = (value) => formatNumber(value, "pl-PL"),
  value,
  onSelect,
  surface = "default",
  className,
}: {
  amounts: number[]
  format?: (value: number) => string
  value?: number | null
  onSelect: (value: number) => void
  surface?: "default" | "card"
  className?: string
}) {
  return (
    <div
      role="group"
      aria-label="Quick amounts"
      className={cn("grid min-w-0 gap-1", className)}
      style={{
        gridTemplateColumns: `repeat(${Math.max(1, amounts.length)}, minmax(0, ${
          amounts.length === 1 ? "132px" : "1fr"
        }))`,
      }}
    >
      {amounts.map((amount) => (
        <button
          key={amount}
          type="button"
          aria-pressed={value === amount}
          onClick={() => onSelect(amount)}
          className={cn(
            "h-9 min-w-0 flex-1 truncate rounded-[var(--radius-button,999px)] px-3 type-footnote font-numeric tabular-nums transition-[background-color,color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.985]",
            value === amount
              ? "bg-primary font-semibold text-primary-foreground"
              : surface === "card"
                ? "bg-surface-1 font-semibold text-foreground hover:bg-surface-3 dark:bg-surface-3 dark:hover:bg-white/[0.12]"
                : "border border-transparent bg-well font-medium text-foreground hover:bg-well-strong",
          )}
        >
          {format(amount)}
        </button>
      ))}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Choice and methods                                                         */
/* -------------------------------------------------------------------------- */

export function MethodTrigger({
  name,
  onClick,
  className,
}: {
  name: string
  onClick: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex h-14 w-full items-center justify-between gap-3 rounded-control px-3 text-left transition-colors hover:bg-surface-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <span className="type-callout font-medium">{name}</span>
      <ChevronDown className="size-5 text-text-tertiary" aria-hidden="true" />
    </button>
  )
}

export function MethodGroup({
  label,
  children,
  className,
}: {
  label: string
  children: ReactNode
  className?: string
}) {
  const moveSelection = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"]
    if (!keys.includes(event.key)) return

    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        '[role="radio"]:not([disabled])',
      ),
    )
    if (items.length === 0) return

    const currentIndex = items.findIndex((item) => item === document.activeElement)
    const lastIndex = items.length - 1
    let nextIndex: number

    if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = lastIndex
    } else if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = currentIndex < lastIndex ? currentIndex + 1 : 0
    } else {
      nextIndex = currentIndex > 0 ? currentIndex - 1 : lastIndex
    }

    event.preventDefault()
    items[nextIndex].focus()
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      onKeyDown={moveSelection}
      className={cn(
        "grid min-w-0 grid-cols-1 gap-2",
        className,
      )}
    >
      {children}
    </div>
  )
}

export function SelectionIndicator({
  selected = false,
  shape = "circle",
  className,
}: {
  selected?: boolean
  shape?: "circle" | "square"
  className?: string
}) {
  const radius = shape === "circle" ? "rounded-full" : "rounded-chip"
  return selected ? (
    <span
      className={cn(
        "flex size-[26px] shrink-0 items-center justify-center bg-primary text-primary-foreground transition-colors",
        radius,
        className,
      )}
      aria-hidden="true"
    >
      <Check className="size-4" strokeWidth={2.5} />
    </span>
  ) : (
    <span
      className={cn(
        "size-[26px] shrink-0 border-[1.3px] border-hairline-strong bg-surface-1 transition-colors dark:border-hairline-strong dark:bg-transparent",
        radius,
        className,
      )}
      aria-hidden="true"
    />
  )
}

export function Checkbox({
  checked = false,
  onCheckedChange,
  onChange,
  disabled,
  className,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  onCheckedChange?: (checked: boolean) => void
}) {
  return (
    <span className={cn("relative inline-flex shrink-0 items-center justify-center", className)}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => {
          onCheckedChange?.(event.target.checked)
          onChange?.(event)
        }}
        className="peer sr-only"
        {...props}
      />
      <SelectionIndicator
        shape="square"
        selected={checked}
        className="peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background peer-disabled:cursor-not-allowed peer-disabled:opacity-45"
      />
    </span>
  )
}

export function Radio({
  checked = false,
  onCheckedChange,
  onChange,
  disabled,
  className,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  onCheckedChange?: (checked: boolean) => void
}) {
  return (
    <span className={cn("relative inline-flex shrink-0 items-center justify-center", className)}>
      <input
        type="radio"
        checked={checked}
        disabled={disabled}
        onChange={(event) => {
          onCheckedChange?.(event.target.checked)
          onChange?.(event)
        }}
        className="peer sr-only"
        {...props}
      />
      <SelectionIndicator
        shape="circle"
        selected={checked}
        className="peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background peer-disabled:cursor-not-allowed peer-disabled:opacity-45"
      />
    </span>
  )
}

export function Switch({
  checked = false,
  onCheckedChange,
  disabled,
  onClick,
  className,
  ...props
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> & {
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={(event) => {
        onCheckedChange?.(!checked)
        onClick?.(event)
      }}
      className={cn(
        "relative h-7 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-2 disabled:pointer-events-none disabled:opacity-45",
        checked ? "bg-primary" : "bg-hairline-strong dark:bg-surface-3 dark:ring-1 dark:ring-hairline-strong",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-[3px] size-[22px] rounded-full bg-white shadow transition-all",
          checked ? "left-[19px]" : "left-[3px]",
        )}
      />
    </button>
  )
}

/**
 * Standard form-zone container on the cashier sheet. Groups one coherent step
 * (amount entry, authorization details, or bonus) on a soft surface card with
 * an optional unified `type-footnote text-muted-foreground font-medium` header and trailing action.
 */
export function FormCard({
  title,
  action,
  children,
  className,
}: {
  title?: string
  action?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn("grid gap-3 rounded-card bg-surface-2 p-4", className)}>
      {title || action ? (
        <div className="flex items-center justify-between gap-2">
          {title ? <h3 data-section-label className="type-footnote font-medium text-muted-foreground">{title}</h3> : <span />}
          {action}
        </div>
      ) : null}
      {children}
    </div>
  )
}

/**
 * Standard preference toggle row (e.g. "Save card for later", "Save BLIK 1-Click").
 * Single source of truth for toggle typography, spacing, and disabled states.
 */
export function ToggleCard({
  id,
  label,
  description,
  checked = false,
  disabled = false,
  onCheckedChange,
  variant = "card",
  className,
}: {
  id: string
  label: string
  description?: string
  checked?: boolean
  disabled?: boolean
  onCheckedChange?: (checked: boolean) => void
  variant?: "card" | "inline"
  className?: string
}) {
  const labelId = `${id}-label`
  return (
    <div
      className={cn(
        variant === "card"
          ? "rounded-card bg-surface-2 px-4 py-3"
          : "-mx-4 mt-2 border-t border-hairline px-4 pt-4",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <label
          id={labelId}
          htmlFor={id}
          className={cn(
            "grid min-w-0 flex-1 select-none gap-1",
            disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
          )}
        >
          <span className="type-footnote text-muted-foreground font-semibold">{label}</span>
          {description ? <span className="type-caption-1 text-muted-foreground font-normal">{description}</span> : null}
        </label>
        <Switch
          id={id}
          checked={disabled ? false : checked}
          disabled={disabled}
          onCheckedChange={(next) => {
            if (!disabled) onCheckedChange?.(next)
          }}
          aria-labelledby={labelId}
          className="shrink-0"
        />
      </div>
    </div>
  )
}

export function MethodRow({
  icon,
  title,
  description,
  badge,
  selected = false,
  disabled = false,
  onClick,
  variant = "select",
  className,
}: {
  icon: ReactNode
  title: string
  description?: string
  badge?: ReactNode
  selected?: boolean
  /** Disabled rows render at 60% opacity and ignore taps (Figma State=Disabled). */
  disabled?: boolean
  onClick?: () => void
  /** "select" shows radio indicators (destination pickers); "navigate" shows a chevron (method lists that push a detail screen). */
  variant?: "select" | "navigate"
  className?: string
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      role={variant === "select" ? "radio" : undefined}
      aria-checked={variant === "select" ? selected : undefined}
      tabIndex={variant === "select" ? (selected ? 0 : -1) : undefined}
      onClick={onClick}
      className={cn(
        "group flex w-full min-w-0 items-center gap-3 rounded-card bg-surface-2 px-4 py-3 text-left transition-[background-color,transform] duration-150 hover:bg-surface-3/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99] active:bg-surface-3 dark:bg-surface-2 dark:hover:bg-surface-3/70 dark:active:bg-surface-3",
        variant === "select" && selected && "bg-accent-soft ring-[1.5px] ring-inset ring-accent-selected-ring dark:bg-surface-3",
        disabled && "cursor-not-allowed opacity-60 hover:bg-surface-2 active:scale-100 dark:hover:bg-surface-2",
        className,
      )}
    >
      <span className="flex h-8 w-[52px] shrink-0 items-center justify-center">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="type-subheadline block truncate text-foreground font-semibold">{title}</span>
        {description ? (
          <span className="type-footnote mt-0.5 block truncate text-muted-foreground font-normal">{description}</span>
        ) : null}
      </span>
      <span className="flex shrink-0 items-center gap-2">
        {badge ? <span className="shrink-0">{badge}</span> : null}
        {variant === "select" ? (
          <SelectionIndicator selected={selected} />
        ) : (
          <ChevronRight
            className="size-4 shrink-0 text-text-tertiary transition-colors group-hover:text-primary"
            aria-hidden="true"
          />
        )}
      </span>
    </button>
  )
}

export type SheetPickerOption = {
  value: string
  label: string
  subtitle?: string
  icon?: ReactNode
  iconSrc?: string
  badgeText?: string
  badgeColor?: string
}

/**
 * Shared 52×32 pill-shaped white brand chip so payment and bank
 * marks never shrink inside flex rows or get pinched at the edges.
 */
export function PaymentChip({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      // 46×28 white pill that hosts payment marks. No max-width/height caps and
      // no horizontal padding on purpose: Tabler plates (size × 1.667 wide) are
      // allowed to overflow and are clipped centred by overflow-hidden, so each
      // wordmark can be sized per logo for a uniform optical weight (see the
      // per-logo size table in DESIGN-SYSTEM.md). Light-variant plates have a
      // white background, so the clip is seamless on the white pill.
      className={cn(
        "flex h-7 w-[46px] shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-payment-chip,999px)] border border-hairline bg-white text-zinc-900",
        className,
      )}
      aria-hidden="true"
    >
      {children}
    </span>
  )
}

function SheetOptionVisual({ option }: { option: SheetPickerOption }) {
  if (option.icon) {
    return (
      <span
        className="flex h-9 w-[53px] shrink-0 items-center justify-center"
        aria-hidden="true"
      >
        {option.icon}
      </span>
    )
  }
  if (option.iconSrc) {
    return (
      <PaymentChip className="px-1.5 py-1">
        <img src={option.iconSrc} alt="" className="max-h-full max-w-full object-contain" />
      </PaymentChip>
    )
  }
  if (option.badgeText) {
    return (
      <span
        className="type-caption-2 flex size-8 shrink-0 items-center justify-center rounded-full text-white font-medium"
        style={{ backgroundColor: option.badgeColor ?? "var(--primary)" }}
        aria-hidden="true"
      >
        {option.badgeText}
      </span>
    )
  }
  return (
    <PaymentChip>
      <Landmark className="size-4 text-foreground" />
    </PaymentChip>
  )
}

/**
 * iOS-native bottom-sheet selector replacing browser <select> menus inside
 * payment forms and payout destination pickers. The label sits above the
 * field only — an inside floating label is reserved for typed inputs
 * (`FloatingInput`, `CurrencyAmountField`).
 */
export function SheetPickerField({
  id,
  label,
  sheetTitle,
  placeholder = "Choose an option",
  value,
  options,
  onChange,
  error = false,
  surface = "default",
  hint,
  hideLabel = false,
  borderless = false,
  describedBy,
  className,
}: {
  id: string
  label: string
  sheetTitle?: string
  placeholder?: string
  value: string
  options: SheetPickerOption[]
  onChange: (value: string) => void
  error?: boolean
  /** "page" = standalone on the page surface (Figma Selector Field Surface=Page:
   *  surface-2 fill, borderless); "card" = inside a tinted card (white preview ring). */
  surface?: "default" | "card" | "page"
  /** Supporting line under the field (Figma Sheet Picker Field hint row); turns danger in the Error state. */
  hint?: string
  /** Hide the above-field label row (e.g. Bank Picker Card instances in payout sheets). */
  hideLabel?: boolean
  /** Borderless white box for selectors sitting on a gray card surface (flat tone). */
  borderless?: boolean
  describedBy?: string
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const selected = options.find((option) => option.value === value)
  const iconOptions = options.filter((option) => option.iconSrc)
  const previewOptions = selected ? [] : iconOptions.slice(0, 3)
  const remainingCount = selected ? 0 : Math.max(0, options.length - previewOptions.length)

  return (
    <>
      <div className={cn("grid gap-2", className)}>
        {hideLabel ? null : (
          <label htmlFor={id} className="type-footnote font-semibold text-muted-foreground">
            {label}
          </label>
        )}
        <button
          id={id}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-invalid={error || undefined}
          aria-describedby={hint ? `${id}-hint` : describedBy}
          onClick={() => setOpen(true)}
          className={cn(
            "flex min-h-14 w-full items-center justify-between gap-3 pl-3 pr-4 py-3 text-left focus-visible:outline-none active:scale-[0.99]",
            !borderless && surface !== "page" && "hover:border-hairline-strong",
            fieldBoxClassName({ tone: borderless ? "flat" : surface === "page" ? "page" : "surface", error, focusPseudo: "visible" }),
            "transition-[border-color,box-shadow,background-color,transform]",
          )}
        >
          <span className="flex min-w-0 flex-1 items-center gap-3">
            {selected ? <SheetOptionVisual option={selected} /> : null}
            <span className="truncate type-subheadline font-semibold text-foreground">
              {selected ? selected.label : placeholder}
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-2">
            {previewOptions.length > 0 ? (
              <span className="flex items-center -space-x-1.5" aria-hidden="true">
                {previewOptions.map((option) => (
                  <span
                    key={option.value}
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-hairline bg-white p-1 ring-2 dark:border-white/15",
                      surface === "card" ? "ring-surface-1 dark:ring-surface-1" : "ring-surface-2 dark:ring-surface-2",
                    )}
                  >
                    <img src={option.iconSrc} alt="" className="max-h-full max-w-full object-contain" />
                  </span>
                ))}
                {remainingCount > 0 ? (
                  <span
                    className={cn(
                      "type-caption-2 inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface-1 font-semibold text-muted-foreground ring-2 dark:border-white/15 dark:bg-surface-3",
                      surface === "card" ? "ring-surface-1 dark:ring-surface-1" : "ring-surface-2 dark:ring-surface-2",
                    )}
                  >
                    +{remainingCount}
                  </span>
                ) : null}
              </span>
            ) : null}
            <ChevronRight className="size-4 text-text-tertiary" aria-hidden="true" />
          </span>
        </button>
        {hint ? (
          <p id={`${id}-hint`} role={error ? "alert" : undefined} className={cn("px-1 type-caption-1 font-normal", error ? "text-danger" : "text-muted-foreground")}>
            {hint}
          </p>
        ) : null}
      </div>

      <CashierSheet open={open} title={sheetTitle ?? label} onClose={() => setOpen(false)}>
        <MethodGroup label={sheetTitle ?? label}>
          {options.map((option) => (
            <MethodRow
              key={option.value}
              icon={<SheetOptionVisual option={option} />}
              title={option.label}
              description={option.subtitle}
              variant="select"
              selected={option.value === value}
              onClick={() => {
                onChange(option.value)
                setOpen(false)
              }}
            />
          ))}
        </MethodGroup>
      </CashierSheet>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Review and feedback                                                        */
/* -------------------------------------------------------------------------- */

const SummaryVariantContext = createContext<"card" | "receipt" | "bare">("card")

export function SummaryList({
  children,
  variant = "card",
  className,
  collapsible = false,
  collapsedLabel,
  defaultExpanded = false,
}: {
  children: ReactNode
  /** "card" = filled panel on the background; "receipt" = filled receipt on the background;
   *  "bare" = flat rows inside an already-filled card (no nested fill, hairline-separated). */
  variant?: "card" | "receipt" | "bare"
  className?: string
  /** Collapse the rows behind a disclosure line by default (Figma: Variant=Receipt Collapsed).
   *  The trigger line always stays visible; tapping it expands the full summary. */
  collapsible?: boolean
  /** Trigger line shown while collapsed, e.g. the payment summary line above the CTA. */
  collapsedLabel?: ReactNode
  defaultExpanded?: boolean
}) {
  const [open, setOpen] = useState(defaultExpanded)
  const regionId = useId()

  const list = (
    <dl
      className={cn(
        variant === "receipt"
          ? "grid rounded-card bg-surface-2 px-4 py-3"
          : variant === "bare"
            ? "grid"
            : "rounded-card bg-surface-2 px-4 py-2",
        !collapsible && className,
      )}
    >
      {children}
    </dl>
  )

  return (
    <SummaryVariantContext.Provider value={variant}>
      {collapsible ? (
        <div className={cn("grid gap-1.5", className)}>
          {/* Expanded rows sit above the trigger so the footer CTA below stays
              anchored under the thumb; the chevron points up while collapsed
              (tap to expand upward) and flips down once open. */}
          {open ? <div id={regionId}>{list}</div> : null}
          <button
            type="button"
            aria-expanded={open}
            aria-controls={regionId}
            onClick={() => setOpen((value) => !value)}
            className="flex w-full items-center justify-between gap-3 rounded px-1 py-1 text-left type-footnote text-muted-foreground tabular-nums transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex min-w-0 flex-1 items-center gap-3">{collapsedLabel}</span>
            <ChevronDown className={cn("size-4 shrink-0 transition-transform duration-150", !open && "rotate-180")} aria-hidden="true" />
          </button>
        </div>
      ) : (
        list
      )}
    </SummaryVariantContext.Provider>
  )
}

export function SummaryRow({
  label,
  value,
  detail,
  emphasis = false,
  positive = false,
  valueClassName,
  className,
}: {
  label: string
  value: ReactNode
  detail?: string
  emphasis?: boolean
  positive?: boolean
  valueClassName?: string
  className?: string
}) {
  const variant = useContext(SummaryVariantContext)
  const isReceipt = variant !== "card"

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4",
        isReceipt
          ? emphasis
            ? "mt-[10px] border-t border-hairline pt-[10px] first:mt-0 first:border-t-0 dark:border-hairline"
            : "mt-2 first:mt-0"
          : emphasis
            ? "mt-1 border-t border-hairline pb-2 pt-3 first:mt-0 first:border-t-0"
            : "py-2",
        className,
      )}
    >
      <dt
        className={cn(
          "min-w-0",
          emphasis
            ? "type-subheadline text-foreground font-semibold"
            : "type-footnote text-muted-foreground font-normal",
        )}
      >
        {label}
        {detail ? <span className="type-caption-1 mt-0.5 block text-muted-foreground font-normal">{detail}</span> : null}
      </dt>
      <dd
        className={cn(
          "shrink-0 text-right tabular-nums",
          positive
            ? "font-semibold text-[var(--fee-free,var(--success))]"
            : "text-foreground",
          "type-subheadline font-semibold",
          valueClassName,
        )}
      >
        {value}
      </dd>
    </div>
  )
}

type StatusTone = "success" | "warning" | "error"

const statusTone: Record<StatusTone, { Icon: LucideIcon; badge: string }> = {
  success: { Icon: Check, badge: "bg-success-solid text-white" },
  warning: { Icon: Clock, badge: "bg-warning-solid text-white" },
  error: { Icon: X, badge: "bg-danger-solid text-white" },
}

export function StatusToast({
  title,
  description,
  tone = "success",
  className,
  ...props
}: {
  title: string
  description?: string
  tone?: StatusTone
} & HTMLAttributes<HTMLDivElement>) {
  const { Icon, badge } = statusTone[tone]

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      aria-live={tone === "error" ? "assertive" : "polite"}
      className={cn(
        "flex items-center gap-3 rounded-card bg-surface-2 px-4 py-3 shadow-[var(--toast-shadow,0_16px_48px_rgba(0,0,0,0.55))] animate-in fade-in slide-in-from-top-2 duration-200 motion-reduce:animate-none",
        className,
      )}
      {...props}
    >
      <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-full", badge)}>
        <Icon className="size-4" strokeWidth={2.5} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="type-callout text-foreground font-medium">{title}</p>
        {description ? (
          <p className="type-footnote mt-0.5 text-muted-foreground font-normal">{description}</p>
        ) : null}
      </div>
    </div>
  )
}

type StatusHeadingTone = StatusTone | "neutral"

const statusHeadingTone: Record<StatusHeadingTone, { Icon: LucideIcon; badge: string }> = {
  success: { Icon: Check, badge: "bg-success-solid text-white" },
  warning: { Icon: Clock, badge: "bg-warning-solid text-white" },
  error: { Icon: X, badge: "bg-danger-solid text-white" },
  neutral: { Icon: Clock, badge: "bg-neutral-solid text-white" },
}

/**
 * Redirect interstitial for redirect-based flows (P24 / bank transfer, card 3DS):
 * a minimal Yandex-Pay-style handoff screen — spinner, title, one short line.
 * BLIK never shows it — the user is already in their banking app by design.
 */
export function RedirectPanel({
  title = "Redirecting to your bank",
  description = "Confirm your deposit there — we'll bring you right back.",
  className,
}: {
  title?: string
  description?: string
  className?: string
}) {
  return (
    <div className={cn("grid place-items-center gap-3 py-2 text-center", className)} role="status">
      <span
        aria-hidden="true"
        className="size-10 rounded-full border-2 border-hairline-strong border-t-primary motion-safe:animate-spin motion-reduce:animate-none"
      />
      <div className="grid justify-items-center gap-1">
        <h2 className="type-title-3 font-semibold">{title}</h2>
        {description ? (
          <p className="type-subheadline max-w-[32ch] text-balance text-muted-foreground font-normal">{description}</p>
        ) : null}
      </div>
    </div>
  )
}

/** Tone badge for status heroes: 48px default, 40px compact. Owns the tone
 *  glyph map so it can be used standalone (amount-led heroes where the badge
 *  and the money form the mark and the title renders as a caption below). */
/** 24px solid tone dot with a white glyph (Figma `Mini Status Badge`): timeline steps and pill badges. */
export function MiniStatusBadge({
  tone,
  icon: Icon,
  className,
}: {
  tone: "success" | "warning" | "error" | "neutral"
  icon?: LucideIcon
  className?: string
}) {
  const toneMap = {
    success: { Icon: Check, badge: "bg-success-solid" },
    warning: { Icon: Clock, badge: "bg-warning-solid" },
    error: { Icon: X, badge: "bg-danger-solid" },
    neutral: { Icon: Clock, badge: "bg-neutral-solid" },
  } as const
  const { Icon: ToneIcon, badge } = toneMap[tone]
  const Glyph = Icon ?? ToneIcon
  return (
    <span
      aria-hidden="true"
      className={cn("flex size-6 shrink-0 items-center justify-center rounded-full text-white", badge, className)}
    >
      <Glyph className="size-3.5" strokeWidth={2.5} />
    </span>
  )
}

/**
 * Home Hub entry bar for pending withdrawals (Figma `Pending Withdrawals Bar`:
 * Count = One / Many): warning mini-badge + count/total caption row + Link
 * Button "View" affordance on a surface-2 card. Tapping switches the hub to
 * the Withdraw tab. The caller owns count/total formatting.
 */
export function PendingWithdrawalsBar({
  count,
  totalLabel,
  onClick,
}: {
  count: number
  totalLabel: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full min-w-0 items-center justify-between gap-2 rounded-card bg-surface-2 px-3 py-2.5 text-left transition-[transform,background-color] duration-150 hover:bg-surface-3/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99] active:bg-surface-3 dark:hover:bg-surface-3/70 dark:active:bg-surface-3"
    >
      <span className="flex min-w-0 items-center gap-2">
        <MiniStatusBadge tone="warning" />
        <span className="min-w-0 truncate type-caption-1 text-muted-foreground tabular-nums">
          <span className="font-semibold text-foreground">
            {count === 1 ? "1 pending withdrawal" : `${count} pending withdrawals`}
          </span>
          {" · "}
          {totalLabel}
        </span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-1 type-footnote font-semibold text-primary">
        <span>View</span>
        <ChevronRight className="size-3.5" aria-hidden="true" />
      </span>
    </button>
  )
}

export function StatusBadge({
  tone,
  icon,
  compact = false,
}: {
  tone: StatusHeadingTone
  /** Overrides the tone glyph (e.g. pending uses Clock, not the alert glyph). */
  icon?: LucideIcon
  compact?: boolean
}) {
  const { Icon: ToneIcon, badge } = statusHeadingTone[tone]
  const Icon = icon ?? ToneIcon
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full",
        compact ? "size-10" : "size-12",
        badge,
      )}
      aria-hidden="true"
    >
      <Icon className={compact ? "size-5" : "size-6"} strokeWidth={2.5} />
    </span>
  )
}

export function StatusHeading({
  tone,
  title,
  emphasis,
  description,
  headingRef,
  className,
  icon,
  extraDescribedBy,
  stable = false,
  compact = false,
}: {
  tone: StatusHeadingTone
  /** Omit for the description-only hero (Figma Content=DescOnly: badge + body, no visible title). */
  title?: string
  emphasis?: string
  description?: string
  headingRef?: Ref<HTMLHeadingElement>
  className?: string
  /** Overrides the tone glyph (e.g. canceled vs expired share the neutral tone). */
  icon?: LucideIcon
  /** Extra element id(s) to associate with the heading, e.g. a live countdown line. */
  extraDescribedBy?: string
  /** Reserve fixed one-line emphasis + two-line body slots so state changes
   * swap text without shifting the content below (iOS-style static hero). */
  stable?: boolean
  /** Compact status screen: 40px badge + 17px headline title instead of the
   * 48px badge + 20px title ceremonial hero. The amount stays the only hero. */
  compact?: boolean
}) {
  const descriptionId = useId()
  const hasDescription = Boolean(emphasis || description)
  const describedBy = [hasDescription || stable ? descriptionId : null, extraDescribedBy].filter(Boolean).join(" ") || undefined
  // Every tone opens the screen the same way: icon, title and
  // description are centered, matching the success layout.
  return (
    <div className={cn("flex flex-col items-center gap-2 text-center", compact && "gap-1.5", className)}>
      <StatusBadge tone={tone} icon={icon} compact={compact} />
      <div className="min-w-0">
        {title ? (
          <h2
            ref={headingRef}
            tabIndex={-1}
            aria-describedby={describedBy}
            className={cn("outline-none", compact ? "type-headline font-semibold" : "type-title-3 font-semibold")}
          >
            {title}
          </h2>
        ) : null}
        {hasDescription || stable ? (
          <div id={descriptionId} className="mx-auto mt-1.5 max-w-[30ch]">
            <div className={cn("flex justify-center", stable && "min-h-[22px]")}>
              {emphasis ? (
                <p className="type-subheadline text-pretty text-foreground font-semibold">{emphasis}</p>
              ) : null}
            </div>
            <div className={cn("flex justify-center", stable && "min-h-[44px]")}>
              {description ? (
                <p className="type-subheadline text-pretty text-muted-foreground font-normal">{description}</p>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}

export function InlineNotice({
  title,
  children,
  icon,
  tone = "info",
  className,
}: {
  title: string
  children?: ReactNode
  icon?: ReactNode
  tone?: "info" | "neutral" | "warning" | "danger"
  className?: string
}) {
  const isInfo = tone === "info" || tone === "neutral"
  return (
    <div
      role={tone === "danger" ? "alert" : "note"}
      className={cn(
        "flex gap-3 rounded-card p-4",
        isInfo && "bg-status-info-surface",
        tone === "warning" && "bg-warning-surface",
        tone === "danger" && "bg-danger-surface",
        className,
      )}
    >
      <span
        className={cn(
          "mt-0.5 shrink-0",
          tone === "warning"
            ? "text-warning"
            : tone === "danger"
              ? "text-danger"
              : "text-status-info",
        )}
      >
        {icon ?? <Info className="size-5" aria-hidden="true" />}
      </span>
      <div className="min-w-0">
        <p className="type-callout text-foreground font-medium">{title}</p>
        {children ? <div className="type-footnote mt-0.5 text-muted-foreground font-normal">{children}</div> : null}
      </div>
    </div>
  )
}

/**
 * The one empty / error shell for the cashier (Figma `Empty State`:
 * Tone × Action, Form = Bare only). A bare 56px glyph (History / Clock /
 * CircleAlert in primary / warning / danger per tone) sits above the title —
 * no ring, card ground, or glass marks. History empty, filtered empty,
 * history error and the withdrawal empty state all render through this so
 * they share container, icon, type scale and full-width action.
 */
export function EmptyState({
  icon,
  title,
  description,
  detail,
  action,
  onAction,
  actionVariant = "primary",
  className,
}: {
  icon: ReactNode
  title: string
  description: string
  /** Extra muted line under the description (e.g. min/max limits). */
  detail?: ReactNode
  action?: string
  onAction?: () => void
  /** Semantic tone of the state; the glyph color carries it (see callers). */
  tone?: "empty" | "pending" | "error"
  actionVariant?: "primary" | "secondary"
  className?: string
}) {
  return (
    <div className={cn("relative grid place-items-center px-5 py-6 text-center", className)}>
      <span className="relative z-[1] mb-3 flex items-center justify-center" aria-hidden="true">
        {icon}
      </span>
      <p className="type-title-3 relative z-[1] font-semibold">{title}</p>
      <p className="type-footnote relative z-[1] mt-1 max-w-[30ch] text-pretty text-muted-foreground font-normal">{description}</p>
      {detail ? <p className="type-caption-1 relative z-[1] mt-1 text-text-tertiary font-normal">{detail}</p> : null}
      {action && onAction ? (
        <ActionButton
          variant={actionVariant}
          size="md"
          fullWidth
          className="relative z-[1] mt-5 w-full justify-self-stretch"
          onClick={onAction}
        >
          {action}
        </ActionButton>
      ) : null}
    </div>
  )
}

/**
 * Pulsing placeholder rows for list loading states (Figma `Skeleton Rows`):
 * 60px surface-2 cards (`rounded-card`) with a 12px gap, matching the
 * History loading screen and the 64px HistoryRow rhythm. Decorative only —
 * callers own the `role="status"` announcement.
 */
export function SkeletonRows({
  rows = 3,
  className,
}: {
  rows?: number
  className?: string
}) {
  return (
    <div className={cn("grid gap-3", className)} aria-hidden="true">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="h-[60px] animate-pulse rounded-card bg-surface-2 motion-reduce:animate-none"
        />
      ))}
    </div>
  )
}

/**
 * Compact security reassurance line placed directly below payment confirmation CTAs.
 */
export function SecureTransactionNote({
  methodName,
  label,
  className,
}: {
  methodName?: string
  /** Factual override for methods with a specific approval step (e.g. BLIK). */
  label?: string
  className?: string
}) {
  const resolvedLabel = label ?? (methodName
    ? `Encrypted & secure ${methodName} transaction`
    : "Encrypted & secure transaction")
  return (
    <p
      className={cn(
        "flex items-center justify-center gap-1.5 type-caption-1 text-muted-foreground",
        className,
      )}
    >
      <Lock className="size-3.5 shrink-0" aria-hidden="true" />
      <span>{resolvedLabel}</span>
    </p>
  )
}

/**
 * Compact balance subtitle rendered inside `CashierHeader` on pushed sub-screens.
 */
export function HeaderBalanceSubtitle({
  label = "Balance",
  value,
  visible = true,
  onToggleVisible,
  className,
}: {
  label?: string
  value: string
  visible?: boolean
  onToggleVisible?: () => void
  className?: string
}) {
  const text = `${label}: ${visible ? value : "••••"}`
  if (!onToggleVisible) {
    return <span className={className}>{text}</span>
  }
  return (
    <button
      type="button"
      onClick={onToggleVisible}
      aria-label={visible ? `${label}: ${value}. Hide balance` : `${label} hidden. Show balance`}
      aria-pressed={!visible}
      className={cn(
        "relative inline-flex h-4 items-center gap-1 rounded px-1.5 transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring after:absolute after:-inset-x-1.5 after:-inset-y-2 after:content-['']",
        className,
      )}
    >
      <span>{text}</span>
      {visible ? <Eye className="size-3 shrink-0 opacity-60" aria-hidden="true" /> : <EyeOff className="size-3 shrink-0 opacity-60" aria-hidden="true" />}
    </button>
  )
}

/**
 * Compact sticky compliance footer bar for cashier home screens.
 */
export function RewardPill({
  label,
  className,
}: {
  label: string
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full bg-white/85 py-0.5 pl-1.5 pr-0.5 type-caption-2 font-semibold text-foreground shadow-[var(--shadow-soft)] backdrop-blur-xs tabular-nums dark:bg-white/12 dark:shadow-none",
        className,
      )}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-success-solid text-white"
      >
        <Gift className="size-2.5 stroke-[2.25]" />
      </span>
    </span>
  )
}

/**
 * Bonus Offer leading icon (Figma Reward Pill, Content=Icon only): a solid
 * circle with a white glyph when active (success-solid), greyed when muted
 * (opted-out/locked). Lg = 44px hub/step-2, Md = 36px compact/mini.
 */
export function BonusIconCircle({
  tone = "active",
  icon = "gift",
  size = "lg",
  className,
}: {
  tone?: "active" | "muted"
  icon?: "gift" | "plus" | "sparkles" | "lock" | "zap"
  size?: "lg" | "md" | "sm"
  className?: string
}) {
  const Icon = icon === "plus" ? Plus : icon === "sparkles" ? Sparkles : icon === "lock" ? Lock : icon === "zap" ? Zap : Gift
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-surface-1",
        size === "lg" ? "size-11 p-[3px]" : size === "md" ? "size-9 p-[2.5px]" : "size-6 p-[2.5px]",
        tone === "active" && "shadow-[0_1px_2px_0_rgb(13_13_20/0.05),0_2px_6px_-1px_rgb(13_13_20/0.07)]",
        className,
      )}
    >
      <span
        className={cn(
          "flex size-full items-center justify-center rounded-full",
          tone === "active" ? "bg-success-solid text-white" : "bg-well-strong text-muted-foreground",
        )}
      >
        <Icon className={size === "lg" ? "size-5" : size === "md" ? "size-[17px]" : "size-3.5"} strokeWidth={2.25} />
      </span>
    </span>
  )
}

/**
 * Trailing meta pill on payment method rows (Figma `Meta Badge` set):
 * Default (grey) = a deposit with this method earns no bonus, Info (blue) =
 * informational count such as saved cards. Bonus-eligible methods show no
 * trailing pill at all (the green "Bonus" Active pill was retired — see
 * `MethodList`). 19px tall (11px label, 8px horizontal padding).
 */
export function MetaBadge({
  tone = "default",
  label,
  className,
}: {
  tone?: "default" | "info"
  label?: string
  className?: string
}) {
  const text = label ?? (tone === "info" ? "2 saved cards" : "Bonus unavailable")
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2 py-[3px] type-caption-2 font-medium tabular-nums",
        tone === "default" && "bg-surface-3 text-muted-foreground",
        tone === "info" && "bg-bonus-badge-bg text-primary-text",
        className,
      )}
    >
      {text}
    </span>
  )
}

/** Quiet standalone note card (Figma `Note Card`): muted footnote text on surface-2. Forward-looking: not yet wired into App screens (specimen in Molecules/Lists & Notes). */
export function NoteCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-card bg-surface-2 px-4 py-3.5 type-footnote text-muted-foreground font-normal", className)}>
      {children}
    </div>
  )
}

export type ResponsiblePlayLimitItem = {
  label: string
  resetNote: string
  /** Remaining amount text without the trailing "left" (e.g. "1 500 PLN"). */
  remaining: string
  /** Total limit text (e.g. "2 000 PLN"), rendered after "of". */
  limit: string
  /** Exhausted limit: remaining renders in the warning token. */
  empty?: boolean
}

/** Daily/weekly/monthly limit rows inside one card (Figma `Responsible Play Limit List`), rendered at the top of the Responsible play sheet when limits are set. */
export function ResponsiblePlayLimitList({
  items,
  className,
}: {
  items: ResponsiblePlayLimitItem[]
  className?: string
}) {
  return (
    <div className={cn("rounded-card bg-surface-2 px-4", className)}>
      {items.map((item, index) => (
        <div
          key={item.label}
          className={cn("flex items-start justify-between gap-4 py-3", index > 0 && "border-t border-hairline")}
        >
          <div className="grid min-w-0 gap-0.5">
            <p className="type-subheadline text-foreground font-semibold">{item.label}</p>
            <p className="type-caption-1 text-muted-foreground font-normal">{item.resetNote}</p>
          </div>
          <div className="shrink-0 text-right">
            <p className={cn("type-subheadline font-semibold tabular-nums", item.empty ? "text-warning" : "text-foreground")}>
              {item.remaining} left
            </p>
            <p className="mt-0.5 type-caption-1 text-muted-foreground font-normal tabular-nums">of {item.limit}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/** "Pay another way" fallback rows shown after a declined rail (Figma `Rail Fallback Strip`). Forward-looking: not yet wired into App screens (declines currently resolve on the status screen). */
export function RailFallbackStrip({
  title,
  description,
  children,
  className,
}: {
  title: string
  description?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn("grid gap-2", className)}>
      <div className="grid gap-0.5">
        <p className="type-footnote text-muted-foreground font-normal">{title}</p>
        {description ? <p className="type-caption-1 text-muted-foreground font-normal">{description}</p> : null}
      </div>
      <div className="grid gap-2">{children}</div>
    </div>
  )
}

/** Dashed-free add-destination row (Figma `Add Destination Row`): plus disc + title/hint. */
export function AddDestinationRow({
  title,
  hint,
  onClick,
  className,
}: {
  title: string
  hint?: string
  onClick?: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 rounded-card bg-surface-1 px-4 py-3 text-left transition-[background-color,transform] duration-150 hover:bg-surface-3/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99] active:bg-surface-3",
        className,
      )}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-3" aria-hidden="true">
        <Plus className="size-6 text-foreground" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="type-subheadline block text-foreground font-semibold">{title}</span>
        {hint ? <span className="type-footnote mt-0.5 block text-muted-foreground font-normal">{hint}</span> : null}
      </span>
    </button>
  )
}

export function CashierComplianceFooter({
  plLicensed = true,
  onResponsiblePlay,
  surface = "canvas",
  className,
}: {
  plLicensed?: boolean
  onResponsiblePlay?: () => void
  /** Surface background the footer sits on ("sheet" matches the Home Hub sheet). */
  surface?: "canvas" | "sheet"
  className?: string
}) {
  void plLicensed
  return (
    <footer
      aria-label="Regulatory and responsible play information"
      className={cn(
        "type-caption-1 relative z-10 flex shrink-0 items-center justify-between gap-3 px-5 py-3 text-muted-foreground font-normal",
        surface === "sheet" ? "bg-surface-1" : "bg-background",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2.5">
        <span className="inline-flex h-6 items-center justify-center rounded-badge bg-surface-2 px-1.5 type-caption-2 font-semibold text-muted-foreground dark:bg-surface-3/80">
          18+
        </span>
        {onResponsiblePlay ? (
          <button
            type="button"
            onClick={onResponsiblePlay}
            className="inline-flex items-center gap-0.5 rounded font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>Play limits</span>
            <ChevronRight className="size-3.5 shrink-0 opacity-75" aria-hidden="true" />
          </button>
        ) : (
          <span className="inline-flex items-center gap-0.5 font-medium text-muted-foreground">
            <span>Play limits</span>
            <ChevronRight className="size-3.5 shrink-0 opacity-75" aria-hidden="true" />
          </span>
        )}
      </span>
      <span className="inline-flex items-center gap-1.5 text-muted-foreground">
        <Lock className="size-3.5 shrink-0 text-text-tertiary" aria-hidden="true" />
        <span>PCI-DSS Secured</span>
      </span>
    </footer>
  )
}

