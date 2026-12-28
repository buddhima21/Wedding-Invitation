import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Reveal, SECTION_EASE } from '../../components/animations'
import { Button, SectionHeading } from '../../components/common'
import { RSVP_DATA } from '../../data'

export default function RSVP() {
  const [guestName, setGuestName] = useState('')
  const [attendance, setAttendance] = useState('accept')
  const [guests, setGuests] = useState('1')
  const [message, setMessage] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <section
      id="rsvp"
      className="py-section-sm md:py-section-lg bg-surface paper-grain"
    >
      <Reveal className="max-w-2xl mx-auto px-page-margin">
        <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-xl md:p-section-sm flex flex-col gap-gutter-xl">
          <SectionHeading
            eyebrow={RSVP_DATA.eyebrow}
            title={RSVP_DATA.heading}
            subtitle={RSVP_DATA.description}
          />

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
            {/* Guest Name */}
            <label className="flex flex-col gap-gutter-sm w-full">
              <span className="font-label text-label-sm uppercase text-on-surface">
                Guest Full Name
              </span>
              <input
                type="text"
                required
                value={guestName}
                onChange={(event) => setGuestName(event.target.value)}
                placeholder="Enter your full name"
                className="w-full min-h-12 px-gutter-md py-gutter-sm bg-surface text-on-surface placeholder:text-on-surface-variant border border-outline-variant rounded-sm font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            {/* Attendance Confirmation */}
            <fieldset className="flex flex-col gap-gutter-sm">
              <legend className="font-label text-label-sm uppercase text-on-surface mb-gutter-xs">
                Attendance Confirmation
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {[
                  { value: 'accept', label: 'Joyfully Accepts' },
                  { value: 'decline', label: 'Regretfully Declines' },
                ].map((option) => (
                  <label
                    key={option.value}
                    className="flex items-center gap-gutter-sm min-h-12 px-gutter-md py-gutter-sm bg-surface border border-outline-variant rounded-sm cursor-pointer hover:border-secondary"
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value={option.value}
                      checked={attendance === option.value}
                      onChange={(event) => setAttendance(event.target.value)}
                      className="text-primary focus:ring-primary border-outline accent-primary"
                    />
                    <span className="font-body text-body-md text-on-surface">
                      {option.label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Number of Guests */}
            <label className="flex flex-col gap-gutter-sm w-full">
              <span className="font-label text-label-sm uppercase text-on-surface">
                Number of Guests
              </span>
              <select
                value={guests}
                onChange={(event) => setGuests(event.target.value)}
                className="w-full min-h-12 px-gutter-md py-gutter-sm bg-surface text-on-surface border border-outline-variant rounded-sm font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                {RSVP_DATA.guestOptions.map((label, index) => (
                  <option key={label} value={String(index + 1)}>
                    {label}
                  </option>
                ))}
              </select>
            </label>

            {/* Optional Message */}
            <label className="flex flex-col gap-gutter-sm w-full">
              <span className="font-label text-label-sm uppercase text-on-surface">
                Message or Dietary Notes (Optional)
              </span>
              <textarea
                rows={3}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Share a warm note for the couple or any dietary preferences..."
                className="w-full px-gutter-md py-gutter-sm bg-surface text-on-surface placeholder:text-on-surface-variant border border-outline-variant rounded-sm font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <Button type="submit" className="w-full">
              <span className="font-label text-label-lg">Send RSVP</span>
            </Button>
          </form>

          <AnimatePresence>
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: SECTION_EASE }}
                className="text-center py-gutter-lg flex flex-col items-center gap-gutter-sm border-t border-outline-variant"
              >
                <span
                  className="material-symbols-outlined text-display-md-mobile text-secondary"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  {RSVP_DATA.successTitle}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {RSVP_DATA.successMessage}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Direct Contact Numbers from Invitation Card */}
          <div className="pt-gutter-lg border-t border-outline-variant flex flex-col items-center gap-gutter-sm text-center">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              Or Contact Directly
            </span>
            <div className="flex flex-wrap items-center justify-center gap-gutter-md md:gap-gutter-xl">
              {RSVP_DATA.contacts.map((contact) => (
                <a
                  key={contact.name}
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-gutter-xs font-body text-body-md text-on-surface hover:text-secondary transition-colors duration-state-change"
                >
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {contact.name}
                  </span>
                  <span aria-hidden="true" className="text-outline-variant">
                    |
                  </span>
                  <span className="tabular-nums">{contact.phoneDisplay}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
