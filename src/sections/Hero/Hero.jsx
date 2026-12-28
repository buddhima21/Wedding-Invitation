import { motion } from 'framer-motion'
import { SECTION_EASE } from '../../components/animations'
import { HeroCornerFlourish } from '../../components/common'
import { COUPLE, HERO_DATA } from '../../data'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen scroll-mt-16 flex items-end justify-center overflow-hidden bg-primary"
    >
      {/* Photo graded with subtle warmth and muted saturation to match the editorial palette */}
      <img
        src={HERO_DATA.image}
        alt={HERO_DATA.alt}
        className="absolute inset-0 w-full h-full object-cover object-[50%_26%] sepia-[0.22] saturate-[0.82] contrast-[1.04] brightness-[0.97]"
      />

      {/* Champagne-gold & soft-beige tonal wash to harmonize greens and asphalt */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-secondary/25 mix-blend-multiply"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-soft-beige/25 via-secondary/15 to-transparent mix-blend-soft-light"
      />

      {/* Warm espresso editorial scrim for depth and text contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-on-secondary/95 via-primary/65 via-45% to-primary/25"
      />

      <HeroCornerFlourish className="absolute top-gutter-xl right-gutter-xl w-32 h-32 text-secondary/45" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: SECTION_EASE }}
        className="relative z-10 max-w-4xl mx-auto px-page-margin pb-section-sm md:pb-section-lg pt-section-lg text-center flex flex-col items-center gap-gutter-md drop-shadow-[0_2px_12px_rgba(35,26,19,0.55)]"
      >
        <p className="font-body text-body-lg text-on-primary max-w-xl text-pretty">
          {HERO_DATA.introText}
        </p>

        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
          {COUPLE.bride.shortName}{' '}
          <span className="font-script text-script-lg text-secondary mx-gutter-xs">
            &amp;
          </span>{' '}
          {COUPLE.groom.shortName}
        </h1>

        <div className="flex items-center gap-gutter-md text-on-primary">
          <span className="h-px w-10 bg-secondary" aria-hidden="true" />
          <p className="font-label text-label-lg uppercase">
            {COUPLE.weddingDateLabel}
          </p>
          <span className="h-px w-10 bg-secondary" aria-hidden="true" />
        </div>

        <a
          href="#invitation"
          aria-label="Scroll to wedding invitation"
          className="mt-gutter-lg inline-flex flex-col items-center gap-gutter-xs text-on-primary/90 hover:text-on-primary transition-colors duration-state-change"
        >
          <span className="font-label text-label-sm uppercase">Scroll</span>
          <span
            className="material-symbols-outlined text-title-lg animate-bounce"
            aria-hidden="true"
          >
            keyboard_arrow_down
          </span>
        </a>
      </motion.div>
    </section>
  )
}
