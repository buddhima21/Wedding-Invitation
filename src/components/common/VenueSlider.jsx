import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SECTION_EASE } from '../animations'

const SLIDE_VARIANTS = {
  enter: (direction) => ({
    x: direction >= 0 ? '100%' : '-100%',
    opacity: 0.4,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction >= 0 ? '-100%' : '100%',
    opacity: 0.4,
  }),
}

/**
 * Timed and manually controllable image slider with directional transitions,
 * hover/focus pause, swipe gestures, and pagination dots.
 */
export function VenueSlider({ photos = [], intervalMs = 4500 }) {
  const [[index, direction], setSlide] = useState([0, 1])
  const [isPaused, setIsPaused] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const total = photos.length

  const goTo = useCallback(
    (nextIndex, dir) => {
      if (total === 0) return
      const wrapped = ((nextIndex % total) + total) % total
      setSlide([wrapped, dir])
    },
    [total]
  )

  const goNext = useCallback(() => {
    goTo(index + 1, 1)
  }, [goTo, index])

  const goPrev = useCallback(() => {
    goTo(index - 1, -1)
  }, [goTo, index])

  useEffect(() => {
    if (total <= 1 || isPaused || isHovered) return undefined
    const timer = window.setInterval(() => {
      setSlide(([current]) => [((current + 1) % total + total) % total, 1])
    }, intervalMs)
    return () => window.clearInterval(timer)
  }, [total, isPaused, isHovered, intervalMs, index])

  if (total === 0) return null

  const currentPhoto = photos[index]

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Venue photo gallery"
      tabIndex={0}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') goNext()
        if (event.key === 'ArrowLeft') goPrev()
      }}
      className="relative aspect-[16/10] w-full bg-surface-container-low border border-outline-variant rounded-md overflow-hidden shadow-sm select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={currentPhoto.id}
          custom={direction}
          variants={SLIDE_VARIANTS}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.55, ease: SECTION_EASE }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            if (info.offset.x < -50) goNext()
            else if (info.offset.x > 50) goPrev()
          }}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
        >
          <img
            src={currentPhoto.src}
            alt={currentPhoto.alt}
            draggable={false}
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Bottom readability gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-on-secondary/85 via-on-secondary/35 to-transparent"
      />

      {/* Previous / Next Controls */}
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous venue photo"
            className="absolute left-gutter-sm sm:left-gutter-md top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low/90 text-on-surface border border-outline-variant shadow-sm hover:bg-surface-container-low transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              chevron_left
            </span>
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next venue photo"
            className="absolute right-gutter-sm sm:right-gutter-md top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low/90 text-on-surface border border-outline-variant shadow-sm hover:bg-surface-container-low transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </>
      )}

      {/* Play / Pause Auto-Slide Button */}
      {total > 1 && (
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? 'Resume automatic slideshow' : 'Pause automatic slideshow'}
          className="absolute top-gutter-sm sm:top-gutter-md right-gutter-sm sm:right-gutter-md z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-on-secondary/65 text-on-primary border border-on-primary/20 hover:bg-on-secondary/85 transition-colors duration-state-change cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {isPaused ? 'play_arrow' : 'pause'}
          </span>
        </button>
      )}

      {/* Caption, Counter, and Pagination Dots */}
      <div className="absolute inset-x-0 bottom-0 z-10 px-gutter-md sm:px-gutter-lg py-gutter-sm sm:py-gutter-md flex items-center justify-between gap-gutter-md">
        <div className="min-w-0">
          <p className="font-body text-body-md text-on-primary truncate">
            {currentPhoto.caption}
          </p>
        </div>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <div className="hidden sm:flex items-center gap-1.5">
            {photos.map((photo, dotIndex) => {
              const isActive = dotIndex === index
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() =>
                    goTo(dotIndex, dotIndex >= index ? 1 : -1)
                  }
                  aria-label={`View photo ${dotIndex + 1}: ${photo.caption}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all duration-state-change cursor-pointer ${
                    isActive
                      ? 'w-5 bg-secondary'
                      : 'w-2 bg-on-primary/55 hover:bg-on-primary/85'
                  }`}
                />
              )
            })}
          </div>

          <span className="font-label text-label-sm text-on-primary/90 tabular-nums">
            {index + 1} / {total}
          </span>
        </div>
      </div>
    </div>
  )
}
