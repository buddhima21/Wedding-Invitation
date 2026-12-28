/**
 * Delicate corner floral decoration used on the envelope screen.
 */
export function CornerFloral({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none text-tertiary opacity-60 ${className}`}
      viewBox="0 0 200 200"
      fill="none"
    >
      <path
        d="M12 180C22 120 55 70 115 40C140 28 165 20 185 16"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M48 112C35 95 36 74 48 64C60 76 62 96 48 112Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M84 74C78 52 88 34 104 30C108 46 100 66 84 74Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M68 94C90 92 108 102 112 118C96 120 76 110 68 94Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="136" cy="30" r="3" fill="currentColor" opacity="0.5" />
      <circle cx="32" cy="144" r="2.5" fill="currentColor" opacity="0.5" />
    </svg>
  )
}

/**
 * Subtle corner flourish used over the hero portrait.
 */
export function HeroCornerFlourish({ className = 'text-on-primary/30' }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      viewBox="0 0 160 160"
      fill="none"
    >
      <path
        d="M148 12C110 24 72 52 44 108"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M98 42C82 32 70 40 72 54C86 58 96 52 98 42Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M72 72C54 68 46 80 54 92C68 90 74 82 72 72Z"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  )
}

/**
 * Horizontal botanical divider used above the invitation heading.
 */
export function BotanicalDivider({ className = 'w-16 h-10 text-tertiary' }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 80 44" fill="none">
      <path d="M8 22H72" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <path
        d="M40 6C34 14 34 24 40 32C46 24 46 14 40 6Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M24 14C28 20 34 22 40 22C34 26 28 26 24 14Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M56 14C52 20 46 22 40 22C46 26 52 26 56 14Z"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  )
}

/**
 * Closing botanical flourish displayed in the footer.
 */
export function ClosingFlourish({
  className = 'w-24 h-8 text-tertiary opacity-80 mt-gutter-xs',
}) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 120 32" fill="none">
      <path d="M10 16H110" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <path
        d="M60 6C56 12 56 20 60 26C64 20 64 12 60 6Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="42" cy="16" r="2" fill="currentColor" />
      <circle cx="78" cy="16" r="2" fill="currentColor" />
    </svg>
  )
}
