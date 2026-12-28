import { COUPLE, FOOTER_DATA } from '../../data'
import { ClosingFlourish } from '../common'

/**
 * Editorial closing footer with monogram seal and botanical flourish.
 */
export function Footer() {
  return (
    <footer className="py-section-sm md:py-section-lg bg-[#FAF4EB] border-t border-outline-variant">
      <div className="max-w-3xl mx-auto px-page-margin text-center flex flex-col items-center gap-gutter-md">
        <span className="flex h-24 w-24 items-center justify-center rounded-full border border-[#B89554]/35 bg-[#FAF4EB] p-1 shadow-sm">
          <img
            src={COUPLE.logo}
            alt={COUPLE.logoAlt}
            className="h-full w-full rounded-full object-contain mix-blend-multiply"
          />
        </span>

        <p className="font-label text-label-lg uppercase text-on-surface-variant">
          {COUPLE.weddingDateLabel}
        </p>

        <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
          {FOOTER_DATA.thankYouMessage}
        </p>

        <ClosingFlourish />
      </div>
    </footer>
  )
}
