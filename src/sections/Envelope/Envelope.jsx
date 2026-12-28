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
      onClick={openInvitation}
      className="relative min-h-[100svh] w-full handmade-paper flex flex-col items-center justify-center gap-4 sm:gap-5 px-gutter-md py-5 sm:py-6 border-b border-outline-variant overflow-hidden cursor-pointer"
    >
      <CornerFloral className="absolute top-0 left-0 w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 opacity-70" />
      <CornerFloral className="absolute bottom-0 right-0 w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 rotate-180 opacity-70" />

      {/* Physical 3D Luxury Envelope sized to fit comfortably in every viewport */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: SECTION_EASE }}
        className="envelope-stage relative w-full max-w-[min(480px,62vh)] pt-4 sm:pt-6 flex justify-center"
      >
        <div
          id="envelopeWrapper"
          role="button"
          tabIndex={isOpen ? -1 : 0}
          aria-label={
            isOpen ? 'Wedding invitation opened' : 'Open the wedding invitation'
          }
          aria-expanded={isOpen}
          aria-disabled={isOpen}
          onKeyDown={handleKeyDown}
          className={`envelope-3d envelope-studio-shadow relative w-full aspect-[16/10] bg-[#E3D1B4] rounded-[6px] border border-[#B89554]/50 transition-transform duration-500 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89554] ${
            isOpen ? 'is-open' : ''
          }`}
        >
          {/* Inner Recessed Paper Liner */}
          <div className="cotton-envelope-surface absolute inset-2.5 rounded-[3px] border border-[#B89554]/30" />

          {/* Emerging Invitation Card */}
          <div className="invitation-card absolute inset-x-5 sm:inset-x-8 top-4 bottom-4 z-10 bg-surface-container-low border border-[#B89554]/55 rounded-[3px] shadow-xl p-gutter-sm sm:p-gutter-md flex flex-col items-center justify-center text-center gap-1">
            <img
              src={COUPLE.logo}
              alt={COUPLE.logoAlt}
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain mix-blend-multiply brightness-[1.06] contrast-[1.08]"
            />
            <span className="font-label text-[9px] sm:text-label-sm uppercase tracking-[1.6px] text-on-surface-variant">
              Together with their families
            </span>
            <p className="font-script text-[26px] leading-[1.15] sm:text-[34px] text-[#554537]">
              {COUPLE.bride.shortName} &amp; {COUPLE.groom.shortName}
            </p>
            <p className="font-body text-[10px] sm:text-body-md text-on-surface-variant">
              {COUPLE.weddingDateLabel}
            </p>
          </div>

          {/* Side Flaps with Directional Paper Shading */}
          <div className="absolute inset-0 z-20 pointer-events-none rounded-[5px] overflow-hidden">
            <div className="envelope-flap flap-left absolute inset-0" />
            <div className="envelope-flap flap-right absolute inset-0" />
          </div>

          {/* Bottom Flap with Soft Upward Paper Shadow */}
          <div className="flap-bottom-wrap absolute inset-0 z-[22] pointer-events-none">
            <div className="envelope-flap flap-bottom absolute inset-0 rounded-b-[5px]" />
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 640 400"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M0 400 320 180 640 400"
                stroke="#B89554"
                strokeOpacity="0.4"
                strokeWidth="1.15"
              />
            </svg>
          </div>

          {/* Animated Top Flap with Cast Shadow & Gold Foil Edge */}
          <div className="flap-top-wrap absolute inset-0 z-30 pointer-events-none">
            <div className="envelope-flap flap-top absolute inset-0 rounded-t-[5px]" />
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 640 400"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M0 0 320 232 640 0"
                stroke="#B89554"
                strokeOpacity="0.58"
                strokeWidth="1.4"
              />
              <path
                d="M18 0 320 218 622 0"
                stroke="#C8AD83"
                strokeOpacity="0.32"
                strokeWidth="0.9"
              />
            </svg>
          </div>

          {/* Circular Embossed Seal Badge with Uncropped HP Floral Crest */}
          <div className="envelope-monogram absolute left-1/2 top-[56%] z-40 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#E2C896] via-[#B89554] to-[#8C6D38] p-[3px] shadow-[0_8px_20px_rgba(70,58,50,0.28),0_2px_6px_rgba(70,58,50,0.18)]">
              <div className="flex h-full w-full items-center justify-center rounded-full overflow-hidden bg-[#FAF4EB] p-1 border border-[#B89554]/30 shadow-[inset_0_1px_4px_rgba(70,58,50,0.12)]">
                <img
                  src={COUPLE.logo}
                  alt={COUPLE.logoAlt}
                  className="h-full w-full rounded-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.08]"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Invitation Intro Copy */}
      <div className="relative z-10 flex max-w-lg flex-col items-center gap-1.5 sm:gap-2 text-center">
        <p className="font-label text-label-sm uppercase tracking-[2.2px] text-on-surface-variant">
          {ENVELOPE_DATA.eyebrow}
        </p>
        <h1
          id="envelope-heading"
          className="font-display text-display-md-mobile sm:text-[38px] sm:leading-[1.12] md:text-[42px] text-[#554537] text-balance"
        >
          A Celebration of Love
        </h1>
        <p className="font-script text-[30px] leading-[1.18] sm:text-[36px] text-[#554537]">
          {COUPLE.bride.shortName} &amp; {COUPLE.groom.shortName}
        </p>
        <p className="font-label text-label-sm uppercase tracking-[1.8px] text-on-surface-variant">
          {COUPLE.weddingDateLabel}
        </p>

        <button
          type="button"
          onClick={openInvitation}
          aria-disabled={isOpen}
          className="mt-2 inline-flex min-h-11 sm:min-h-12 items-center justify-center gap-gutter-sm rounded-[4px] border border-[#8E7042] bg-[#554537] px-gutter-xl font-label text-label-lg uppercase tracking-[1.8px] text-[#F8F5EF] shadow-md transition-all duration-state-change hover:-translate-y-0.5 hover:bg-[#463A32] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89554] cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            mail
          </span>
          {isOpen ? 'Opening invitation' : ENVELOPE_DATA.buttonLabel}
        </button>
        <p
          aria-live="polite"
          className="min-h-5 font-body text-body-md text-on-surface-variant"
        >
          {isOpen
            ? 'Your invitation is opening…'
            : 'Tap anywhere on the screen to open your invitation'}
        </p>
      </div>
    </section>
  )
}
