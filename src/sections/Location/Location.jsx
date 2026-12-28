import { useState } from 'react'
import { motion } from 'framer-motion'
import { Reveal, SECTION_EASE } from '../../components/animations'
import { Button, Modal, VenueSlider } from '../../components/common'
import { LOCATION_DATA, VENUE_PHOTOS } from '../../data'

export default function Location() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <section
      id="location"
      className="py-section-sm md:py-section-lg bg-surface-container"
    >
      <Reveal className="max-w-5xl mx-auto px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
        <div className="md:col-span-5 flex flex-col items-start gap-gutter-md">
          <span className="font-label text-label-lg uppercase text-on-surface-variant">
            {LOCATION_DATA.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            {LOCATION_DATA.venueName}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {LOCATION_DATA.address}
          </p>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {LOCATION_DATA.arrivalNotes}
          </p>

          <Button
            variant="outline"
            onClick={() => setIsModalOpen(true)}
            className="mt-gutter-sm"
          >
            <span
              className="material-symbols-outlined text-title-md text-on-surface-variant"
              aria-hidden="true"
            >
              location_on
            </span>
            <span className="font-label text-label-lg">View Location</span>
          </Button>
        </div>

        {/* Hotel Photo Slider */}
        <div className="md:col-span-7">
          <VenueSlider photos={VENUE_PHOTOS} />
        </div>
      </Reveal>

      {/* Location Details Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        ariaLabel="Venue location details"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.25, ease: SECTION_EASE }}
          className="bg-surface-container-low border border-outline-variant rounded-md max-w-md w-full p-gutter-xl text-center flex flex-col items-center gap-gutter-md relative"
        >
          <button
            type="button"
            onClick={() => setIsModalOpen(false)}
            aria-label="Close location details"
            className="absolute top-gutter-md right-gutter-md inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>

          <span
            className="material-symbols-outlined text-display-md-mobile text-secondary"
            aria-hidden="true"
          >
            location_on
          </span>
          <h3 className="font-headline text-headline-md text-on-surface">
            {LOCATION_DATA.venueName}
          </h3>
          <p className="font-body text-body-md text-on-surface-variant">
            {LOCATION_DATA.modalAddress}
          </p>
          <p className="font-body text-body-md text-on-surface-variant">
            {LOCATION_DATA.modalNote}
          </p>
          <a
            href={LOCATION_DATA.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-xl py-gutter-md bg-primary text-on-primary rounded-sm border border-primary hover:bg-on-secondary transition-colors duration-state-change ease-state-change uppercase font-label text-label-lg"
          >
            <span>Open in Google Maps</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              open_in_new
            </span>
          </a>
        </motion.div>
      </Modal>
    </section>
  )
}
