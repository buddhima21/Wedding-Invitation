import { motion } from 'framer-motion'
import { SECTION_EASE } from '../../components/animations'
import { CornerFloral } from '../../components/common'
import { COUPLE, ENVELOPE_DATA } from '../../data'

export default function Envelope({ isOpen, onOpen }) {
  const openInvitation = () => {
    if (!isOpen) onOpen()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openInvitation()
    }
  }

  return (
    <section
      id="envelopeOverlay"
      aria-labelledby="envelope-heading"
      className="relative min-h-screen handmade-paper flex flex-col items-center justify-center gap-gutter-md px-gutter-md py-6 md:gap-gutter-lg md:py-8 border-b border-outline-variant overflow-hidden"
    >
      <CornerFloral className="absolute top-0 left-0 w-40 h-40 md:w-56 md:h-56" />
      <CornerFloral className="absolute bottom-0 right-0 w-40 h-40 md:w-56 md:h-56 rotate-180" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: SECTION_EASE }}
        className="envelope-stage relative w-full max-w-lg pt-8 sm:pt-10 flex justify-center"
      >
        <div
          id="envelopeWrapper"
          role="button"
          tabIndex={isOpen ? -1 : 0}
          aria-label={isOpen ? 'Wedding invitation opened' : 'Open the wedding invitation'}
          aria-expanded={isOpen}
          aria-disabled={isOpen}
          onClick={openInvitation}
          onKeyDown={handleKeyDown}
          className={`envelope-3d envelope-studio-shadow relative w-full aspect-[16/10] bg-[#E5D3B5] rounded-sm border border-[#B89554]/45 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89554] ${
            isOpen ? 'is-open' : ''
          }`}
        >
          <div className="cotton-envelope-surface absolute inset-2 bg-[#F8F1E9] border border-[#B89554]/30 rounded-sm" />

          <div className="invitation-card absolute inset-x-5 sm:inset-x-8 top-6 bottom-6 z-10 bg-surface-container-low border border-[#B89554]/50 rounded-sm shadow-lg p-gutter-md sm:p-gutter-lg flex flex-col items-center justify-center text-center gap-gutter-xs">
            <img
              src={COUPLE.logo}
              alt={COUPLE.logoAlt}
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain mix-blend-multiply"
            />
            <span className="font-label text-[9px] sm:text-label-sm uppercase tracking-[1.5px] text-on-surface-variant">
              Together with their families
            </span>
            <p className="font-headline text-title-lg sm:text-headline-md text-[#554537]">
              {COUPLE.bride.shortName} &amp; {COUPLE.groom.shortName}
            </p>
            <p className="font-body text-[10px] sm:text-body-md text-on-surface-variant">
              {COUPLE.weddingDateLabel}
            </p>
          </div>

          <div className="absolute inset-0 z-20 pointer-events-none">
            <div className="envelope-flap flap-left cotton-envelope-surface absolute inset-0" />
            <div className="envelope-flap flap-right cotton-envelope-surface absolute inset-0" />
            <div className="envelope-flap flap-bottom cotton-envelope-surface absolute inset-0" />
          </div>

          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[25] w-full h-full"
            viewBox="0 0 640 400"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M0 400 320 180 640 400"
              stroke="#B89554"
              strokeOpacity="0.42"
              strokeWidth="1.2"
            />
          </svg>

          <div className="envelope-flap flap-top absolute inset-0 z-30 pointer-events-none">
            <svg
              aria-hidden="true"
              className="w-full h-full"
              viewBox="0 0 640 400"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M0 0 320 232 640 0"
                stroke="#B89554"
                strokeOpacity="0.55"
                strokeWidth="1.4"
              />
            </svg>
          </div>

          <div
            className="envelope-monogram cotton-envelope-surface absolute left-1/2 top-[56%] z-40 -translate-x-1/2 -translate-y-1/2 flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full border border-[#B89554]/70 bg-[#F8F1E9] p-1.5"
          >
            <div className="flex h-full w-full items-center justify-center rounded-full border border-[#E5D3B5] p-2">
              <img
                src={COUPLE.logo}
                alt=""
                className="h-full w-full rounded-full object-contain mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </motion.div>

      <div className="relative z-10 flex max-w-lg flex-col items-center gap-gutter-sm text-center">
        <p className="font-label text-label-lg uppercase text-on-surface-variant">
          {ENVELOPE_DATA.eyebrow}
        </p>
        <h1
          id="envelope-heading"
          className="font-display text-display-md-mobile md:text-display-md text-[#554537] text-balance"
        >
          A Celebration of Love
        </h1>
        <p className="font-headline text-title-lg text-[#554537]/90">
          {COUPLE.bride.shortName} &amp; {COUPLE.groom.shortName}
          <span aria-hidden="true"> · </span>
          {COUPLE.weddingDateLabel}
        </p>

        <button
          type="button"
          onClick={openInvitation}
          aria-disabled={isOpen}
          className="mt-gutter-sm inline-flex min-h-12 items-center justify-center gap-gutter-sm border border-[#8E7042] bg-[#554537] px-gutter-xl font-label text-label-lg uppercase tracking-[1.5px] text-[#F8F5EF] shadow-md transition-all duration-state-change hover:-translate-y-0.5 hover:bg-[#463A32] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89554]"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            mail
          </span>
          {isOpen ? 'Opening invitation' : ENVELOPE_DATA.buttonLabel}
        </button>
        <p aria-live="polite" className="min-h-5 font-body text-body-md text-on-surface-variant">
          {isOpen ? 'Your invitation is opening…' : 'Select the envelope to reveal your invitation'}
        </p>
      </div>
    </section>
  )
}
