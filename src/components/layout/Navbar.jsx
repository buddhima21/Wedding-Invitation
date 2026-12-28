import { COUPLE, NAV_LINKS } from '../../data'

/**
 * Sticky navigation bar with section anchors and an envelope replay trigger.
 */
export function Navbar({ onReplayEnvelope }) {
  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-xs border-b border-outline-variant">
      <nav
        aria-label="Invitation sections"
        className="max-w-6xl mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-md"
      >
        <a
          href="#hero"
          aria-label="Back to top"
          className="inline-flex items-center justify-center shrink-0 transition-transform duration-state-change hover:scale-105"
        >
          <img
            src={COUPLE.logo}
            alt={COUPLE.logoAlt}
            className="h-14 w-14 object-contain mix-blend-multiply brightness-[1.06] contrast-[1.08]"
          />
        </a>

        <div className="hidden md:flex items-center gap-gutter-xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-label text-label-sm uppercase transition-colors duration-state-change ${
                link.highlight
                  ? 'text-on-surface hover:text-secondary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={onReplayEnvelope}
          className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase text-on-surface-variant hover:text-on-surface min-h-12 px-gutter-sm cursor-pointer transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            mail
          </span>
          <span className="hidden sm:inline">Envelope</span>
        </button>
      </nav>
    </header>
  )
}
