import { useId, type CSSProperties, type SVGProps } from "react"
import { cn } from "@/lib/utils"

/**
 * Frosted Glass 3D bonus mark with translucent ice-glass bowl and glowing
 * coral/magenta/violet "+" coin discs.
 */
export function Bonus3DMark({
  active = true,
  className,
}: {
  active?: boolean
  className?: string
}) {
  const uid = useId()
  const leftId = `${uid}-left`
  const rightId = `${uid}-right`
  const heroId = `${uid}-hero`
  const bowlId = `${uid}-bowl`
  const rimId = `${uid}-rim`
  const clipId = `${uid}-clip`
  const blurId = `${uid}-blur`

  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center transition-opacity duration-150",
        className ?? "size-11",
        !active && "opacity-55 grayscale-[60%]",
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="size-full" fill="none">
        <defs>
          <linearGradient id={leftId} x1="7" y1="14" x2="22" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--brand-gift-start, #F9A8D4)" />
            <stop offset="100%" stopColor="var(--brand-gift-mid, #C026D3)" />
          </linearGradient>
          <linearGradient id={rightId} x1="25" y1="12" x2="41" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--brand-gift-mid, #C084FC)" />
            <stop offset="100%" stopColor="var(--brand-gift-end, #6D28D9)" />
          </linearGradient>
          <linearGradient id={heroId} x1="14" y1="5" x2="32" y2="29" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--brand-gift-start, #FB5B4C)" />
            <stop offset="48%" stopColor="var(--brand-gift-mid, #EC4899)" />
            <stop offset="100%" stopColor="var(--brand-gift-end, #7C3AED)" />
          </linearGradient>
          <linearGradient id={bowlId} x1="8" y1="23" x2="40" y2="43" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="48%" stopColor="#E5ECFF" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#B6C8FA" stopOpacity="0.84" />
          </linearGradient>
          <linearGradient id={rimId} x1="5" y1="23.5" x2="43" y2="23.5" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.25" />
            <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.35" />
          </linearGradient>
          <clipPath id={clipId}>
            <path d="M4.5 23.5H43.5C43.5 34.8 34.8 43.5 24 43.5C13.2 43.5 4.5 34.8 4.5 23.5Z" />
          </clipPath>
          <filter id={blurId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.4" />
          </filter>
        </defs>

        <circle cx="14.5" cy="21" r="8.5" fill={`url(#${leftId})`} />
        <circle cx="33.5" cy="20" r="9.2" fill={`url(#${rightId})`} />
        <circle cx="23.5" cy="17" r="11.5" fill={`url(#${heroId})`} />
        <path
          d="M14.5 11.5C17 7.8 22 6 26.8 6.8"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <g transform="rotate(14 23.5 17)">
          <rect x="21.75" y="10.2" width="3.5" height="13.6" rx="1.6" fill="#FFFFFF" />
          <rect x="16.7" y="15.25" width="13.6" height="3.5" rx="1.6" fill="#FFFFFF" />
        </g>

        <g clipPath={`url(#${clipId})`}>
          <rect x="4" y="23" width="40" height="22" fill={`url(#${bowlId})`} />
          <ellipse cx="22" cy="28" rx="12" ry="9" fill="var(--brand-gift-mid, #EC4899)" fillOpacity="0.46" filter={`url(#${blurId})`} />
          <ellipse cx="32" cy="29" rx="9" ry="7" fill="var(--brand-gift-end, #7C3AED)" fillOpacity="0.34" filter={`url(#${blurId})`} />
          <ellipse cx="14" cy="27" rx="9" ry="6" fill="#FFFFFF" fillOpacity="0.42" filter={`url(#${blurId})`} />
          <path
            d="M9 34.5C13.5 40.5 34.5 40.5 39 34.5"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeLinecap="round"
            filter={`url(#${blurId})`}
          />
        </g>
        <path
          d="M4.5 23.5H43.5C43.5 34.8 34.8 43.5 24 43.5C13.2 43.5 4.5 34.8 4.5 23.5Z"
          stroke="#FFFFFF"
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />
        <line
          x1="6"
          y1="23.7"
          x2="42"
          y2="23.7"
          stroke={`url(#${rimId})`}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}

/**
 * Frosted Glass 3D present mark with translucent ice-glass lid/box and
 * glowing coral/magenta/violet ribbon & bow.
 */
export function BonusGiftMark({
  active = true,
  className,
}: {
  active?: boolean
  className?: string
}) {
  const uid = useId()
  const bowLeftId = `${uid}-bow-left`
  const bowRightId = `${uid}-bow-right`
  const ribbonId = `${uid}-ribbon`
  const bodyGlassId = `${uid}-body-glass`
  const lidGlassId = `${uid}-lid-glass`
  const bodyClipId = `${uid}-body-clip`
  const lidClipId = `${uid}-lid-clip`
  const blurId = `${uid}-blur`

  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center transition-opacity duration-150",
        className ?? "size-11",
        !active && "opacity-55 grayscale-[60%]",
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="size-full" fill="none">
        <defs>
          <linearGradient id={bowLeftId} x1="11" y1="6.5" x2="24" y2="17" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--brand-gift-start, #FB5B4C)" />
            <stop offset="100%" stopColor="var(--brand-gift-mid, #EC4899)" />
          </linearGradient>
          <linearGradient id={bowRightId} x1="24" y1="6.5" x2="37" y2="17" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--brand-gift-mid, #EC4899)" />
            <stop offset="100%" stopColor="var(--brand-gift-end, #7C3AED)" />
          </linearGradient>
          <linearGradient id={ribbonId} x1="18" y1="12" x2="30" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--brand-gift-start, #FB5B4C)" />
            <stop offset="50%" stopColor="var(--brand-gift-mid, #EC4899)" />
            <stop offset="100%" stopColor="var(--brand-gift-end, #7C3AED)" />
          </linearGradient>
          <linearGradient id={bodyGlassId} x1="9" y1="22" x2="39" y2="43" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="52%" stopColor="#E5ECFF" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#B6C8FA" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id={lidGlassId} x1="7.5" y1="16" x2="40.5" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.94" />
            <stop offset="52%" stopColor="#E5ECFF" stopOpacity="0.76" />
            <stop offset="100%" stopColor="#C1D1FA" stopOpacity="0.9" />
          </linearGradient>
          <clipPath id={bodyClipId}>
            <rect x="9.5" y="22.5" width="29" height="20" rx="6.5" />
          </clipPath>
          <clipPath id={lidClipId}>
            <rect x="7.5" y="16" width="33" height="8.5" rx="4.25" />
          </clipPath>
          <filter id={blurId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.2" />
          </filter>
        </defs>

        {/* Sculpted coral-magenta-violet bow loops */}
        <ellipse cx="18" cy="11.6" rx="6.4" ry="4.1" transform="rotate(-24 18 11.6)" fill={`url(#${bowLeftId})`} />
        <ellipse cx="30" cy="11.6" rx="6.4" ry="4.1" transform="rotate(24 30 11.6)" fill={`url(#${bowRightId})`} />
        <path
          d="M13.6 10.6C15 8.8 18 8.3 20.6 9.5"
          stroke="#FFFFFF"
          strokeOpacity="0.58"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M27.8 9.2C30 8.4 32.5 8.9 34 10.4"
          stroke="#FFFFFF"
          strokeOpacity="0.38"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <rect x="20.6" y="12.2" width="6.8" height="4.8" rx="2.4" fill={`url(#${ribbonId})`} />

        {/* Glowing core vertical ribbon visible behind frosted glass */}
        <rect x="20.8" y="16.5" width="6.4" height="25.5" rx="3.2" fill={`url(#${ribbonId})`} />

        {/* Frosted glass gift box base */}
        <g clipPath={`url(#${bodyClipId})`}>
          <rect x="9.5" y="22.5" width="29" height="20" rx="6.5" fill={`url(#${bodyGlassId})`} />
          <ellipse cx="24" cy="27.5" rx="9" ry="11" fill="var(--brand-gift-mid, #EC4899)" fillOpacity="0.42" filter={`url(#${blurId})`} />
          <ellipse cx="24" cy="34" rx="10" ry="7" fill="var(--brand-gift-end, #7C3AED)" fillOpacity="0.28" filter={`url(#${blurId})`} />
          <rect x="21.4" y="22.5" width="5.2" height="20" fill="#FFFFFF" fillOpacity="0.62" />
        </g>
        <rect x="9.5" y="22.5" width="29" height="20" rx="6.5" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="0.95" />

        {/* Wider frosted glass gift box lid */}
        <g clipPath={`url(#${lidClipId})`}>
          <rect x="7.5" y="16" width="33" height="8.5" rx="4.25" fill={`url(#${lidGlassId})`} />
          <ellipse cx="24" cy="19" rx="11" ry="4.8" fill="var(--brand-gift-mid, #EC4899)" fillOpacity="0.34" filter={`url(#${blurId})`} />
          <rect x="21.4" y="16" width="5.2" height="8.5" fill="#FFFFFF" fillOpacity="0.72" />
        </g>
        <rect x="7.5" y="16" width="33" height="8.5" rx="4.25" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.95" />
        <line x1="11" y1="16.7" x2="37" y2="16.7" stroke="#FFFFFF" strokeOpacity="0.95" strokeWidth="1.25" strokeLinecap="round" />
      </svg>
    </span>
  )
}

/**
 * Frosted Glass 3D payment card mark matching the translucent ice-glass +
 * magenta/violet inner core visual language, sized for the 50×32 PaymentChip slot.
 */
export function CardSchemesMark({ className }: { className?: string }) {
  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center gap-[2.5px]", className)}
      aria-hidden="true"
    >
      <svg
        viewBox="0 8 24 8"
        className="h-[6px] w-auto shrink-0 text-[#1434CB] dark:text-white"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M9.112 8.262L5.97 15.758H3.92L2.374 9.775c-.094-.368-.175-.503-.461-.658C1.447 8.864.677 8.627 0 8.479l.046-.217h3.3a.904.904 0 01.894.764l.817 4.338 2.018-5.102zm8.033 5.049c.008-1.979-2.736-2.088-2.717-2.972.006-.269.262-.555.822-.628a3.66 3.66 0 011.913.336l.34-1.59a5.207 5.207 0 00-1.814-.333c-1.917 0-3.266 1.02-3.278 2.479-.012 1.079.963 1.68 1.698 2.04.756.367 1.01.603 1.006.931-.005.504-.602.725-1.16.734-.975.015-1.54-.263-1.992-.473l-.351 1.642c.453.208 1.289.39 2.156.398 2.037 0 3.37-1.006 3.377-2.564m5.061 2.447H24l-1.565-7.496h-1.656a.883.883 0 00-.826.55l-2.909 6.946h2.036l.405-1.12h2.488zm-2.163-2.656l1.02-2.815.588 2.815zm-8.16-4.84l-1.603 7.496H8.34l1.605-7.496z" />
      </svg>
      <svg
        viewBox="0 0 20.7 12.4"
        className="h-[9.5px] w-auto shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="6.2" cy="6.2" r="6.2" fill="#EB001B" />
        <circle cx="14.5" cy="6.2" r="6.2" fill="#F79E1B" />
        <path d="M10.35 1.594 A6.2 6.2 0 0 1 10.35 10.806 A6.2 6.2 0 0 1 10.35 1.594 Z" fill="#FF5F00" />
      </svg>
    </span>
  )
}

/**
 * Official payment wordmarks as clean inline SVGs (geometry from
 * @tabler/payments-react, MIT). Monochrome parts use `currentColor` so they
 * follow the active theme (ink in Day, white in Night); fixed brand accents
 * (BLIK gradient dot, Google "G", Mastercard circles, P24 red) stay true to
 * brand hex. No plate/backdrop rectangle — sits directly on any surface.
 */
type MarkProps = { className?: string; style?: CSSProperties } & SVGProps<SVGSVGElement>

export function BlikMark({ className, style, ...props }: MarkProps) {
  const uid = useId()
  const gid = `${uid}-blik-dot`
  return (
    <svg viewBox="19 13 63 34" className={cn("shrink-0", className)} style={style} fill="none" aria-hidden="true" {...props}>
      <defs>
        <radialGradient id={gid} cx="0" cy="0" r="1" gradientTransform="translate(34.5 17.78) scale(11.8729)" gradientUnits="userSpaceOnUse">
          <stop stopColor="red" />
          <stop offset=".49" stopColor="#E83E49" />
          <stop offset="1" stopColor="#F0F" />
        </radialGradient>
      </defs>
      <path fill="currentColor" d="M42.84 16h4.92v27.79h-4.92zm9.2 9.4h4.9v18.4h-4.9zm27.13 18.4-7.49-9.73 6.84-8.66h-5.87l-6.63 8.45V16H61v27.79h5.02v-9.52l6.63 9.52zM30.22 25.2c-1.6 0-3.1.43-4.49 1.07V16h-4.92v18.6c0 5.23 4.17 9.4 9.4 9.4a9.35 9.35 0 0 0 9.41-9.4c0-5.23-4.27-9.4-9.4-9.4m0 13.9a4.5 4.5 0 0 1 0-8.98 4.5 4.5 0 0 1 4.49 4.49 4.6 4.6 0 0 1-4.5 4.48" />
      <path fill={`url(#${gid})`} d="M37.45 25.19a3.59 3.59 0 1 0 0-7.18 3.59 3.59 0 0 0 0 7.18" />
    </svg>
  )
}

export function ApplePayMark({ className, style, ...props }: MarkProps) {
  return (
    <svg viewBox="15 15 70 34" className={cn("shrink-0", className)} style={style} fill="none" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M29.47 21.61A5 5 0 0 0 30.64 18a5 5 0 0 0-4.53 5.2 4.2 4.2 0 0 0 3.36-1.59" />
      <path fill="currentColor" d="M30.62 23.44c-1.85-.1-3.43 1.06-4.31 1.06-.89 0-2.25-1-3.71-.97a5.5 5.5 0 0 0-4.65 2.82c-2 3.43-.53 8.53 1.4 11.33.95 1.38 2.08 2.9 3.58 2.85 1.41-.06 1.96-.91 3.68-.91s2.21.9 3.7.88c1.56-.03 2.53-1.38 3.47-2.77 1.08-1.58 1.52-3.1 1.55-3.18-.03-.03-3-1.17-3.02-4.57-.03-2.85 2.33-4.21 2.44-4.3a5.3 5.3 0 0 0-4.13-2.24" />
      <path fill="currentColor" d="M46.77 19.58c4.03 0 6.84 2.78 6.84 6.83s-2.87 6.85-6.94 6.85H42.2v7.1h-3.23V19.58zm-4.56 10.97h3.7c2.8 0 4.4-1.5 4.4-4.13s-1.6-4.12-4.39-4.12h-3.71z" />
      <path fill="currentColor" d="M54.45 36.05c0-2.65 2.03-4.27 5.63-4.47l4.14-.25v-1.17c0-1.68-1.13-2.69-3.03-2.69-1.8 0-2.93.87-3.2 2.22h-2.94c.18-2.74 2.51-4.75 6.25-4.75 3.67 0 6.02 1.94 6.02 4.98v10.44h-2.98v-2.5h-.07a5.4 5.4 0 0 1-4.78 2.76c-2.97 0-5.04-1.85-5.04-4.57m9.77-1.36v-1.2l-3.72.23c-1.86.13-2.91.95-2.91 2.25 0 1.32 1.1 2.18 2.76 2.18 2.18 0 3.87-1.46 3.87-3.46" />
      <path fill="currentColor" d="M70.13 45.93V43.4c.23.06.75.06 1.01.06 1.44 0 2.22-.6 2.7-2.16l.27-.94-5.47-15.16H72l3.83 12.33h.06l3.83-12.33H83l-5.67 15.94c-1.3 3.67-2.8 4.85-5.93 4.85-.26 0-1.04-.03-1.27-.07" />
    </svg>
  )
}

export function GooglePayMark({ className, style, ...props }: MarkProps) {
  return (
    <svg viewBox="13 17 75 33" className={cn("shrink-0", className)} style={style} fill="none" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M47.63 40.87H45V20.5h6.94a6.3 6.3 0 0 1 5.9 3.7q.48 1.14.47 2.36 0 2.6-1.88 4.32a6.3 6.3 0 0 1-4.49 1.73h-4.32zm0-17.87v7.1H52a3.5 3.5 0 0 0 2.59-1.04 3.44 3.44 0 0 0 0-4.97 3.4 3.4 0 0 0-2.6-1.08z" />
      <path fill="currentColor" d="M65.17 26.46q2.91 0 4.59 1.56a5.5 5.5 0 0 1 1.68 4.26v8.6h-2.5v-1.94h-.11a5 5 0 0 1-4.33 2.38 5.6 5.6 0 0 1-3.86-1.36 4.4 4.4 0 0 1-1.55-3.41q0-2.18 1.63-3.44a7 7 0 0 1 4.37-1.28q2.34 0 3.84.86v-.6q0-1.37-1.08-2.32a3.7 3.7 0 0 0-2.54-.96q-2.2 0-3.47 1.86l-2.3-1.45q1.9-2.76 5.63-2.76M61.8 36.6q0 1.02.87 1.7c.58.46 1.3.7 2.04.69q1.65 0 2.94-1.23a4 4 0 0 0 1.3-2.88 5.4 5.4 0 0 0-3.41-.97q-1.6 0-2.66.76-1.1.8-1.08 1.93" />
      <path fill="currentColor" d="M85.68 26.91 76.95 47h-2.7l3.25-7.03-5.76-13.06h2.85l4.15 10.02h.05l4.04-10.02z" />
      <path fill="#4285F4" d="M37.2 30.95q0-1.28-.21-2.45H26V33h6.32a5.4 5.4 0 0 1-2.35 3.63v2.92h3.77c2.2-2.04 3.46-5.04 3.46-8.6" />
      <path fill="#34A853" d="M29.98 36.63a7 7 0 0 1-3.97 1.12 7 7 0 0 1-6.57-4.83h-3.88v3.02a11.7 11.7 0 0 0 10.45 6.43c3.16 0 5.8-1.04 7.74-2.82z" />
      <path fill="#FABB05" d="M19.08 30.69q0-1.17.36-2.24v-3.01h-3.88a11.6 11.6 0 0 0 0 10.5l3.88-3.02a7 7 0 0 1-.36-2.23" />
      <path fill="#E94235" d="M26 23.63a6.4 6.4 0 0 1 4.5 1.75l3.33-3.33A11.2 11.2 0 0 0 26 19a11.7 11.7 0 0 0-10.45 6.44l3.88 3.01A7 7 0 0 1 26 23.63" />
    </svg>
  )
}

export function VisaMark({ className, style, ...props }: MarkProps) {
  return (
    <svg viewBox="20 18 63 24" className={cn("shrink-0 text-[#1434CB] dark:text-white", className)} style={style} fill="none" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M48.44 20.43 44.2 39.55h-5.12l4.24-19.12zm21.54 12.35 2.7-7.17 1.55 7.17zm5.71 6.77h4.73l-4.13-19.12h-4.37a2.3 2.3 0 0 0-2.18 1.4l-7.68 17.72h5.38l1.06-2.86h6.57zm-13.36-6.24c.02-5.05-7.22-5.33-7.17-7.58.02-.69.69-1.42 2.17-1.6.73-.1 2.75-.17 5.04.85l.9-4.06a14 14 0 0 0-4.78-.84c-5.06 0-8.62 2.6-8.65 6.33-.03 2.75 2.54 4.29 4.48 5.2 2 .94 2.66 1.54 2.65 2.38-.01 1.29-1.59 1.85-3.06 1.87-2.57.04-4.06-.67-5.25-1.21l-.93 4.2c1.2.53 3.4 1 5.69 1.02 5.38 0 8.9-2.57 8.91-6.56m-21.2-12.88-8.29 19.12h-5.41l-4.08-15.28c-.25-.94-.46-1.29-1.22-1.69a22 22 0 0 0-5.06-1.63l.12-.57h8.71a2.35 2.35 0 0 1 2.36 1.95l2.16 11.1 5.32-13.05z" />
    </svg>
  )
}

export function MastercardMark({ className, style, ...props }: MarkProps) {
  return (
    <svg viewBox="19 10 63 40" className={cn("shrink-0", className)} style={style} fill="none" aria-hidden="true" {...props}>
      <path fill="#EB001B" d="M50.34 43.7A17.6 17.6 0 0 1 38.79 48 17.9 17.9 0 0 1 21 30c0-9.94 7.97-18 17.8-18 4.4 0 8.43 1.62 11.54 4.3a17.6 17.6 0 0 1 24.16 1.02A18 18 0 0 1 79.67 30c0 9.94-7.97 18-17.8 18a17.6 17.6 0 0 1-11.53-4.3" />
      <path fill="#F79E1B" d="M50.34 43.7A18 18 0 0 0 56.59 30c0-5.49-2.43-10.4-6.25-13.7a17.6 17.6 0 0 1 24.16 1.02A18 18 0 0 1 79.67 30c0 9.94-7.97 18-17.8 18a17.6 17.6 0 0 1-11.53-4.3" />
      <path fill="#FF5F00" d="M50.34 43.7A18 18 0 0 0 56.59 30c0-5.49-2.43-10.4-6.25-13.7A18 18 0 0 0 44.08 30c0 5.49 2.43 10.4 6.26 13.7" />
    </svg>
  )
}

export function Przelewy24Mark({ className, style, ...props }: MarkProps) {
  return (
    <svg viewBox="12 16 79 29" className={cn("shrink-0", className)} style={style} fill="none" aria-hidden="true" {...props}>
      <path fill="#D13239" d="M29.1 31.8H35l-.2 1.3-5 4.8H34l-.2 1.5h-6.1l.3-1.5 4.8-4.6H29zm-6.5-2.3c-.1-.1-.3-.2-.5-.3s-.5-.1-.7-.2c-.3 0-.5-.1-.8-.1h-4.8L14 39.4h1.6l.6-3.9h3.1s1.2 0 2.1-.4 1.1-1.5 1.1-1.5.1-.4.2-.9.2-1.1.2-1.5v-.5c0-.3-.1-.6-.2-.9.1-.1 0-.2-.1-.3m-1.3 1.9s-.1.9-.3 1.8c-.1.4-.4.6-.7.7-.5.1-1.2.1-1.2.1h-2.6l.6-3.5h3.7c.2 0 .4.1.5.2s.1.2.1.3c-.1.2-.1.3-.1.4m21.8-2.5h1.5l-1.7 10.5h-1.6zm8.3 2.9h1.5l.5 5.3 2.3-5.3h1.8l.5 5.3 2.3-5.3H62l-3.3 7.5h-1.8l-.5-5.3-2.4 5.4h-1.8z" />
      <path fill="#D13239" d="M40.2 31.9c-.4-.1-1.2-.2-1.8-.2s-.9 0-1.1.1c0 0-1.1.2-1.7.9-.6.8-.8 2.5-.8 2.5s-.4 1.9-.3 2.5.3 1.2 1 1.5c.4.2.9.2 1.3.3 0 0 1.3.1 2.2-.1a3 3 0 0 0 1.9-1.5c.1-.2.2-.4.2-.6l.1-.4h-1.6s-.1 1.1-1 1.2-1.4-.1-1.6-.1-1.1 0-1-.8c0-.9.1-1.1.1-1.1h5.1l.2-1.2c.3-1.5.1-2.6-1.2-3m-.3 2.8h-3.5l.1-.5s.1-.4.4-.6c.2-.2.5-.2.8-.2s1.1-.1 1.7 0c.2 0 .4.2.5.3.1.3 0 1 0 1m9.9-2.8c-.4-.1-1.2-.2-1.8-.2s-.9 0-1.1.1c0 0-1.1.2-1.7.9-.6.8-.8 2.5-.8 2.5s-.4 1.9-.3 2.5.3 1.2 1 1.5c.4.2.9.2 1.3.3 0 0 1.3.1 2.2-.1a3 3 0 0 0 1.9-1.5c.1-.2.2-.4.2-.6l.1-.4h-1.6s-.1 1.1-1 1.2c-.5.1-1 .1-1.5.1-.2 0-1.1 0-1-.8 0-.9.1-1.1.1-1.1h5.1l.2-1.2c.2-1.7 0-2.8-1.3-3.2m-.4 2.8H46l.1-.5s.1-.4.4-.6c.2-.2.5-.2.8-.2s1.1-.1 1.7 0c.2 0 .4.2.5.3.1.3-.1 1-.1 1" />
      <path fill="#D13239" d="m63.8 31.8 1 5.5 2.8-5.5h1.6l-4.1 7.9s-.7 1.4-1.2 1.8-.7.5-1.1.6-.5.1-.9 0l-.4-.1.2-1.4s.6.1 1 0 .7-.8.7-.8l.2-.3-1.5-7.6c.1-.1 1.6-.1 1.7-.1" />
      <path fill="currentColor" d="M69.7 32.6h1.6l.1-.6s.2-1.1.6-1.4c.1-.1.3-.1.6-.2.4-.1 1-.1 1.4-.1.7 0 .9 0 1.6.1s.5.8.5.8l-.1 1s-.1.5-.2.7-.5.4-.8.5c-.5.2-2.4.7-2.4.7l-1.4.4s-.9.3-1.4.8c-.4.4-.7 1-.8 1.5-.1.3-.4 2.6-.4 2.6h7.8l.3-1.6h-6.2l.1-.6s.1-.7.3-.9c.1-.1.1-.2.6-.3l1.3-.4 2.3-.6s1.3-.3 1.8-1 .7-2 .7-2 .1-1.3 0-1.7-.5-.9-.9-1.1c-.5-.2-.9-.3-2.4-.3s-2.1.1-2.8.4-1.1.7-1.4 1.4a13 13 0 0 0-.4 1.9m14.8 3.7 1.1-6.6h-1.9l-6.1 6.5-.3 1.7h5.3l-.4 2.3h1.6l.4-2.3h1.5l.3-1.6zm-1.6 0h-3.4l4.2-4.4zM26 29.8h5s1.1-.9 1.9-1.5 2.2-1.5 2.2-1.5l-2.8-1.3s-2.4 1.5-3.4 2.2c-.9.6-2.9 2.1-2.9 2.1m10.7-3.9-2.3-1.6c1.6-.9 3.2-1.6 4.9-2.3 2.8-1.1 4.3-1.6 4.3-1.6l.5 2.2s-2.7.9-4.2 1.6c-1.7.8-3.2 1.7-3.2 1.7m9.1-3.7-.4-2.3s2.9-.8 5.5-1.2S57 18 57 18l-1.2 3.5s-3-.4-5.9 0c-1.4.1-2.8.3-4.1.7m11.8-.5 1.9-3.9s4.2-.1 7.9.5 7 1.4 6.9 1.5l-9.2 4.8s-2.2-1.4-4.8-2.2c-1.6-.4-2.7-.7-2.7-.7m9.1 4 2 1.5h16.7s0-.5-.5-1.3c-.3-.5-.8-1-1.3-1.5-.2-.2-1-.8-1.5-1.2-1.5-1-2.3-1.3-3.8-2z" />
      <path fill="#D13239" d="M27.1 31.8c-.6 0-1.2.2-1.7.5l.1-.5h-1.7l-1.3 7.5h1.7l.7-4.2c.1-.8.8-1.9 2-1.9h.9l.3-1.5c-.1.1-1 .1-1 .1" />
    </svg>
  )
}

export function CardBadgeMark({ className }: { className?: string }) {
  const uid = useId()
  const backId = `${uid}-back`
  const frontId = `${uid}-front`
  const clipId = `${uid}-clip`
  const blurId = `${uid}-blur`

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className ?? "size-[29px] shrink-0"}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={backId} x1="10" y1="8" x2="38" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--brand-gift-start, #FB5B4C)" />
          <stop offset="50%" stopColor="var(--brand-gift-mid, #EC4899)" />
          <stop offset="100%" stopColor="var(--brand-gift-end, #7C3AED)" />
        </linearGradient>
        <linearGradient id={frontId} x1="6" y1="19" x2="40" y2="41" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="52%" stopColor="#E5ECFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#B6C8FA" stopOpacity="0.88" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect x="6" y="19" width="34" height="22" rx="6" />
        </clipPath>
        <filter id={blurId} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>

      <g transform="rotate(-10 25 22)">
        <rect x="10" y="9" width="32" height="21" rx="5.5" fill={`url(#${backId})`} />
        <rect x="14" y="14" width="6.5" height="4.8" rx="1.4" fill="#FFFFFF" fillOpacity="0.88" />
      </g>

      <g clipPath={`url(#${clipId})`}>
        <rect x="6" y="19" width="34" height="22" rx="6" fill={`url(#${frontId})`} />
        <ellipse cx="22" cy="23" rx="13" ry="8" fill="var(--brand-gift-mid, #EC4899)" fillOpacity="0.45" filter={`url(#${blurId})`} />
        <ellipse cx="32" cy="26" rx="10" ry="7" fill="var(--brand-gift-end, #7C3AED)" fillOpacity="0.34" filter={`url(#${blurId})`} />
        <rect x="10.5" y="25" width="7" height="5" rx="1.5" fill="#FFFFFF" fillOpacity="0.9" />
        <rect x="10.5" y="34" width="16" height="2.2" rx="1.1" fill="#94A3B8" fillOpacity="0.42" />
      </g>
      <rect x="6" y="19" width="34" height="22" rx="6" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1" />
      <line x1="9" y1="19.6" x2="37" y2="19.6" stroke="#FFFFFF" strokeOpacity="0.95" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Flat architectural bank mark sized for the 50×32 PaymentChip slot,
 * matching the monochrome fintech weight of Apple Pay, Google Pay, and Revolut.
 */
export function BankTransferMark({
  instant = false,
  className,
}: {
  instant?: boolean
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className ?? "size-[21px] shrink-0"}
      aria-hidden="true"
    >
      <path
        d="M3.5 9.5L12 4.5L20.5 9.5H3.5Z"
        fill="#18181B"
        fillOpacity="0.08"
        stroke="#18181B"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.25 10V18M10.1 10V18M13.9 10V18M17.75 10V18"
        stroke="#18181B"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M3.5 18.75H20.5"
        stroke="#18181B"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
      {instant ? (
        <>
          <circle cx="19" cy="5.5" r="4.6" fill="var(--button-bg-primary, #7C3AED)" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M19.5 3.1L17.2 6h1.6l-.4 2.1L20.8 5.1h-1.6l.3-2Z" fill="var(--button-text-primary, #FFFFFF)" />
        </>
      ) : null}
    </svg>
  )
}

/**
 * Frosted Glass 3D history/activity icon for empty transaction states.
 */
export function HistoryGlassMark({ className }: { className?: string }) {
  const uid = useId()
  const backId = `${uid}-back`
  const glassId = `${uid}-glass`
  const clipId = `${uid}-clip`
  const blurId = `${uid}-blur`

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className ?? "size-16 shrink-0"}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={backId} x1="10" y1="6" x2="36" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--brand-gift-start, #FB5B4C)" />
          <stop offset="50%" stopColor="var(--brand-gift-mid, #EC4899)" />
          <stop offset="100%" stopColor="var(--brand-gift-end, #7C3AED)" />
        </linearGradient>
        <linearGradient id={glassId} x1="7" y1="16" x2="41" y2="43" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="52%" stopColor="#E5ECFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#B6C8FA" stopOpacity="0.88" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect x="8" y="16" width="32" height="26" rx="7" />
        </clipPath>
        <filter id={blurId} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.4" />
        </filter>
      </defs>

      {/* Tilted glowing token card peeking behind receipt */}
      <g transform="rotate(8 26 17)">
        <rect x="13" y="7" width="24" height="19" rx="5" fill={`url(#${backId})`} />
        <circle cx="25" cy="14" r="3.6" fill="#FFFFFF" fillOpacity="0.88" />
      </g>

      {/* Frosted glass receipt shell */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="8" y="16" width="32" height="26" rx="7" fill={`url(#${glassId})`} />
        <ellipse cx="26" cy="21" rx="13" ry="8" fill="var(--brand-gift-mid, #EC4899)" fillOpacity="0.44" filter={`url(#${blurId})`} />
        <ellipse cx="18" cy="24" rx="10" ry="7" fill="var(--brand-gift-end, #7C3AED)" fillOpacity="0.28" filter={`url(#${blurId})`} />
        <rect x="13.5" y="22.5" width="14" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.9" />
        <rect x="13.5" y="28.5" width="21" height="2.4" rx="1.2" fill="#94A3B8" fillOpacity="0.45" />
        <rect x="13.5" y="33.5" width="16" height="2.4" rx="1.2" fill="#94A3B8" fillOpacity="0.35" />
      </g>
      <rect x="8" y="16" width="32" height="26" rx="7" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1" />
      <line x1="11" y1="16.6" x2="37" y2="16.6" stroke="#FFFFFF" strokeOpacity="0.95" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Frosted Glass 3D alert/error bowl for failed loads or connection errors.
 */
export function ErrorGlassMark({ className }: { className?: string }) {
  const uid = useId()
  const leftId = `${uid}-left`
  const rightId = `${uid}-right`
  const heroId = `${uid}-hero`
  const bowlId = `${uid}-bowl`
  const clipId = `${uid}-clip`
  const blurId = `${uid}-blur`

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className ?? "size-16 shrink-0"}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={leftId} x1="7" y1="14" x2="22" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDA4AF" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
        <linearGradient id={rightId} x1="25" y1="12" x2="41" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#9F1239" />
        </linearGradient>
        <linearGradient id={heroId} x1="14" y1="5" x2="32" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="48%" stopColor="#FF5C77" />
          <stop offset="100%" stopColor="#E12D4E" />
        </linearGradient>
        <linearGradient id={bowlId} x1="8" y1="23" x2="40" y2="43" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="48%" stopColor="#FFE8EE" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#E5E7EB" stopOpacity="0.82" />
        </linearGradient>
        <clipPath id={clipId}>
          <path d="M4.5 23.5H43.5C43.5 34.8 34.8 43.5 24 43.5C13.2 43.5 4.5 34.8 4.5 23.5Z" />
        </clipPath>
        <filter id={blurId} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.4" />
        </filter>
      </defs>

      <circle cx="14.5" cy="21" r="8.5" fill={`url(#${leftId})`} />
      <circle cx="33.5" cy="20" r="9" fill={`url(#${rightId})`} />
      <circle cx="24" cy="17" r="11.5" fill={`url(#${heroId})`} />
      <path d="M20.2 12.6L27.8 20.2M27.8 12.6L20.2 20.2" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />

      <g clipPath={`url(#${clipId})`}>
        <rect x="4" y="23" width="40" height="22" fill={`url(#${bowlId})`} />
        <ellipse cx="23" cy="28" rx="13" ry="9" fill="#F43F5E" fillOpacity="0.42" filter={`url(#${blurId})`} />
        <ellipse cx="14" cy="27" rx="9" ry="6" fill="#FFFFFF" fillOpacity="0.45" filter={`url(#${blurId})`} />
      </g>
      <path
        d="M4.5 23.5H43.5C43.5 34.8 34.8 43.5 24 43.5C13.2 43.5 4.5 34.8 4.5 23.5Z"
        stroke="#FFFFFF"
        strokeOpacity="0.48"
        strokeWidth="0.9"
      />
      <line x1="6" y1="23.7" x2="42" y2="23.7" stroke="#FFFFFF" strokeOpacity="0.95" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Frosted Glass 3D identity badge for verification gate states.
 */
export function IdentityGlassMark({ className }: { className?: string }) {
  const uid = useId()
  const backId = `${uid}-back`
  const glassId = `${uid}-glass`
  const clipId = `${uid}-clip`
  const blurId = `${uid}-blur`

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className ?? "size-16 shrink-0"}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={backId} x1="12" y1="6" x2="36" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--brand-gift-start, #FB5B4C)" />
          <stop offset="50%" stopColor="var(--brand-gift-mid, #EC4899)" />
          <stop offset="100%" stopColor="var(--brand-gift-end, #7C3AED)" />
        </linearGradient>
        <linearGradient id={glassId} x1="6" y1="18" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="52%" stopColor="#E5ECFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#B6C8FA" stopOpacity="0.88" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect x="7" y="18" width="34" height="23" rx="6" />
        </clipPath>
        <filter id={blurId} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>

      {/* Verified shield disc behind ID card */}
      <circle cx="29" cy="15.5" r="10.5" fill={`url(#${backId})`} />
      <path d="M25 15.5l2.6 2.6 5.4-5.4" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Frosted glass ID card front */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="7" y="18" width="34" height="23" rx="6" fill={`url(#${glassId})`} />
        <ellipse cx="28" cy="21" rx="12" ry="8" fill="var(--brand-gift-mid, #EC4899)" fillOpacity="0.44" filter={`url(#${blurId})`} />
        <circle cx="15.5" cy="27.5" r="3.2" fill="#FFFFFF" fillOpacity="0.92" />
        <path d="M11 35c0-2.2 2-3.5 4.5-3.5s4.5 1.3 4.5 3.5" fill="#FFFFFF" fillOpacity="0.85" />
        <rect x="23" y="25" width="12.5" height="2.6" rx="1.3" fill="#FFFFFF" fillOpacity="0.9" />
        <rect x="23" y="30.5" width="9" height="2.4" rx="1.2" fill="#94A3B8" fillOpacity="0.42" />
      </g>
      <rect x="7" y="18" width="34" height="23" rx="6" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1" />
      <line x1="10" y1="18.6" x2="38" y2="18.6" stroke="#FFFFFF" strokeOpacity="0.95" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Frosted Glass 3D pending review clock bowl for verification-in-progress state.
 */
export function PendingGlassMark({ className }: { className?: string }) {
  const uid = useId()
  const leftId = `${uid}-left`
  const heroId = `${uid}-hero`
  const bowlId = `${uid}-bowl`
  const clipId = `${uid}-clip`
  const blurId = `${uid}-blur`

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className ?? "size-16 shrink-0"}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={leftId} x1="8" y1="14" x2="24" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
        <linearGradient id={heroId} x1="15" y1="5" x2="34" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFCA62" />
          <stop offset="50%" stopColor="#FFAA33" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id={bowlId} x1="8" y1="23" x2="40" y2="43" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="48%" stopColor="#FFF2E2" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#E5E7EB" stopOpacity="0.82" />
        </linearGradient>
        <clipPath id={clipId}>
          <path d="M4.5 23.5H43.5C43.5 34.8 34.8 43.5 24 43.5C13.2 43.5 4.5 34.8 4.5 23.5Z" />
        </clipPath>
        <filter id={blurId} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.4" />
        </filter>
      </defs>

      <circle cx="15" cy="21" r="8.5" fill={`url(#${leftId})`} />
      <circle cx="25" cy="17" r="11.5" fill={`url(#${heroId})`} />
      <path d="M25 11.5v5.8l3.8 2.2" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      <g clipPath={`url(#${clipId})`}>
        <rect x="4" y="23" width="40" height="22" fill={`url(#${bowlId})`} />
        <ellipse cx="24" cy="28" rx="13" ry="9" fill="#F97316" fillOpacity="0.4" filter={`url(#${blurId})`} />
        <ellipse cx="14" cy="27" rx="9" ry="6" fill="#FFFFFF" fillOpacity="0.48" filter={`url(#${blurId})`} />
      </g>
      <path
        d="M4.5 23.5H43.5C43.5 34.8 34.8 43.5 24 43.5C13.2 43.5 4.5 34.8 4.5 23.5Z"
        stroke="#FFFFFF"
        strokeOpacity="0.48"
        strokeWidth="0.9"
      />
      <line x1="6" y1="23.7" x2="42" y2="23.7" stroke="#FFFFFF" strokeOpacity="0.95" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Frosted Glass 3D wallet mark matching CardBadgeMark and Bonus3DMark,
 * sized for the 50×32 PaymentChip slot.
 */
export function WalletBadgeMark({ className }: { className?: string }) {
  const uid = useId()
  const backId = `${uid}-back`
  const glassId = `${uid}-glass`
  const clipId = `${uid}-clip`
  const blurId = `${uid}-blur`

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className ?? "size-[29px] shrink-0"}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={backId} x1="12" y1="7" x2="36" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--brand-gift-start, #FB5B4C)" />
          <stop offset="52%" stopColor="var(--brand-gift-mid, #EC4899)" />
          <stop offset="100%" stopColor="var(--brand-gift-end, #7C3AED)" />
        </linearGradient>
        <linearGradient id={glassId} x1="7" y1="18" x2="41" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="52%" stopColor="#E5ECFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#B6C8FA" stopOpacity="0.88" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect x="7" y="18" width="34" height="23" rx="7" />
        </clipPath>
        <filter id={blurId} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>

      <rect x="12" y="9" width="24" height="15" rx="4.5" fill={`url(#${backId})`} />

      <g clipPath={`url(#${clipId})`}>
        <rect x="7" y="18" width="34" height="23" rx="7" fill={`url(#${glassId})`} />
        <ellipse cx="24" cy="22" rx="13" ry="8" fill="var(--brand-gift-mid, #EC4899)" fillOpacity="0.45" filter={`url(#${blurId})`} />
        <rect x="27" y="25.5" width="14" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
        <circle cx="31.5" cy="29.5" r="2.2" fill="var(--primary, #006EFF)" />
      </g>
      <rect x="7" y="18" width="34" height="23" rx="7" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1" />
      <line x1="10" y1="18.6" x2="38" y2="18.6" stroke="#FFFFFF" strokeOpacity="0.95" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Miniature back-of-card CVC visual cue showing the magnetic stripe and 3-digit
 * security code badge, matching Stripe/Apple Pay field hints.
 */
export function CvcHintMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      fill="none"
      className={className ?? "h-5 w-7 shrink-0"}
      aria-hidden="true"
    >
      <rect x="0.75" y="0.75" width="26.5" height="18.5" rx="3.25" fill="#FFFFFF" stroke="#C5CBD6" strokeWidth="1.25" />
      <rect x="1.4" y="4.2" width="25.2" height="3.4" fill="#9CA3AF" />
      <rect x="3.5" y="10.6" width="8.5" height="3.4" rx="1" fill="#E5E7EB" />
      <rect x="12.5" y="9.4" width="13" height="7" rx="3.5" fill="#6B7280" />
      <text
        x="19"
        y="14.55"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="5"
        fontWeight="700"
        letterSpacing="0.15"
        fontFamily="-apple-system, BlinkMacSystemFont, Arial, sans-serif"
      >
        123
      </text>
    </svg>
  )
}
