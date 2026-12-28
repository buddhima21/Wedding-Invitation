import { useState } from 'react'
import { motion } from 'framer-motion'
import { Reveal, SECTION_EASE } from '../../components/animations'
import { Modal } from '../../components/common'
import { GALLERY_PHOTOS } from '../../data'

function MarqueeRow({ photos, direction = 'left', isPaused, onSelect }) {
  const repeatedPhotos = [...photos, ...photos]
  const animationClass = direction === 'right' ? 'marquee-right' : 'marquee-left'

  return (
    <div
      className={`marquee-row relative overflow-hidden ${
        isPaused ? 'marquee-paused' : ''
      }`}
    >
      <div className={`marquee-track flex w-max ${animationClass}`}>
        {repeatedPhotos.map((photo, idx) => (
          <div
            key={`${photo.id}-${idx}`}
            className="shrink-0 pr-3 sm:pr-4 md:pr-5"
          >
            <button
              type="button"
              onClick={() => onSelect(photo)}
              aria-label={`View ${photo.caption}`}
              className="group relative w-[156px] sm:w-[190px] md:w-[215px] lg:w-[230px] aspect-[5/4] overflow-hidden rounded-md border border-outline-variant bg-surface-container shadow-xs cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                style={{ objectPosition: photo.objectPosition || '50% 25%' }}
                className="w-full h-full object-cover transition-transform duration-section-reveal ease-section-reveal group-hover:scale-105"
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null)

  const midpoint = Math.ceil(GALLERY_PHOTOS.length / 2)
  const topRowPhotos = GALLERY_PHOTOS.slice(0, midpoint)
  const bottomRowPhotos = GALLERY_PHOTOS.slice(midpoint)

  const selectedPhoto =
    selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null

  const handleSelectPhoto = (photo) => {
    const idx = GALLERY_PHOTOS.findIndex((item) => item.id === photo.id)
    setSelectedIndex(idx >= 0 ? idx : 0)
  }

  const handlePrev = () => {
    setSelectedIndex((current) =>
      current === null
        ? 0
        : (current - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    )
  }

  const handleNext = () => {
    setSelectedIndex((current) =>
      current === null ? 0 : (current + 1) % GALLERY_PHOTOS.length
    )
  }

  return (
    <section
      id="gallery"
      className="py-section-sm md:py-section-lg bg-surface overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-page-margin mb-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
        <Reveal>
          <span className="font-label text-label-lg uppercase text-on-surface-variant block mb-gutter-xs">
            Moments
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Our <span className="italic font-normal">Gallery</span>
          </h2>
        </Reveal>
      </div>

      {/* Two-Row Moving Photo Marquee */}
      <div className="relative flex flex-col gap-3 sm:gap-4 md:gap-5">
        {/* Soft horizontal edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-24 md:w-32 bg-gradient-to-r from-surface to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-24 md:w-32 bg-gradient-to-l from-surface to-transparent"
        />

        <MarqueeRow
          photos={topRowPhotos}
          direction="left"
          isPaused={Boolean(selectedPhoto)}
          onSelect={handleSelectPhoto}
        />

        <MarqueeRow
          photos={bottomRowPhotos}
          direction="right"
          isPaused={Boolean(selectedPhoto)}
          onSelect={handleSelectPhoto}
        />
      </div>

      {/* Full-Screen Photo Lightbox Modal */}
      <Modal
        isOpen={Boolean(selectedPhoto)}
        onClose={() => setSelectedIndex(null)}
        ariaLabel="Full-screen photo viewer"
        backdropClassName="bg-primary/95"
      >
        <button
          type="button"
          onClick={() => setSelectedIndex(null)}
          aria-label="Close photo viewer"
          className="absolute top-gutter-lg right-gutter-lg z-20 inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-container transition-colors duration-state-change cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>

        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous gallery photo"
          className="absolute left-gutter-md md:left-gutter-xl top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-low/90 text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors duration-state-change cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            chevron_left
          </span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next gallery photo"
          className="absolute right-gutter-md md:right-gutter-xl top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-low/90 text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors duration-state-change cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            chevron_right
          </span>
        </button>

        {selectedPhoto && (
          <motion.div
            key={selectedPhoto.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25, ease: SECTION_EASE }}
            className="max-w-4xl w-full flex flex-col items-center gap-gutter-md px-12"
          >
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              className="max-h-[75vh] w-auto rounded-md border border-secondary/40 object-contain"
            />
            <p className="font-body text-body-md text-on-primary text-center">
              {selectedPhoto.caption} · {selectedIndex + 1} / {GALLERY_PHOTOS.length}
            </p>
          </motion.div>
        )}
      </Modal>
    </section>
  )
}
