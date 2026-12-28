import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Reveal, SECTION_EASE } from '../../components/animations'
import { Button, SectionHeading } from '../../components/common'
import { RSVP_DATA } from '../../data'
import { submitRsvp } from '../../utils'

export default function RSVP() {
  const [guestName, setGuestName] = useState('')
  const [phone, setPhone] = useState('')
  const [attendance, setAttendance] = useState('accept')
  const [guests, setGuests] = useState('1')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const isAttending = attendance === 'accept'

  const resetForm = () => {
    setGuestName('')
    setPhone('')
    setAttendance('accept')
    setGuests('1')
    setMessage('')
    setErrorMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return

    setErrorMessage('')
    setIsSubmitting(true)

    try {
      await submitRsvp({
        guestName: guestName.trim(),
        phone: phone.trim(),
        attendance: isAttending ? 'Joyfully Accepts' : 'Regretfully Declines',
        guests: isAttending ? Number(guests) : 0,
        message: message.trim(),
      })

      resetForm()
      setIsSubmitted(true)
    } catch (error) {
      setErrorMessage(
        error?.message ||
          'Something went wrong while saving your RSVP. Please try again or contact us directly below.'
      )
    } finally {
      setIsSubmitting(false)
    }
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
                disabled={isSubmitting}
                value={guestName}
                onChange={(event) => setGuestName(event.target.value)}
                placeholder="Enter your full name"
                className="w-full min-h-12 px-gutter-md py-gutter-sm bg-surface text-on-surface placeholder:text-on-surface-variant border border-outline-variant rounded-sm font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none disabled:opacity-60"
              />
            </label>

            {/* Phone / WhatsApp Number */}
            <label className="flex flex-col gap-gutter-sm w-full">
              <span className="font-label text-label-sm uppercase text-on-surface">
                Phone / WhatsApp Number
              </span>
              <input
                type="tel"
                required
                disabled={isSubmitting}
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="e.g. 077 123 4567"
                className="w-full min-h-12 px-gutter-md py-gutter-sm bg-surface text-on-surface placeholder:text-on-surface-variant border border-outline-variant rounded-sm font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none disabled:opacity-60"
              />
            </label>

            {/* Attendance Confirmation */}
            <fieldset className="flex flex-col gap-gutter-sm" disabled={isSubmitting}>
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
                value={isAttending ? guests : '0'}
                disabled={!isAttending || isSubmitting}
                onChange={(event) => setGuests(event.target.value)}
                className="w-full min-h-12 px-gutter-md py-gutter-sm bg-surface text-on-surface border border-outline-variant rounded-sm font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none disabled:opacity-60"
              >
                {!isAttending ? (
                  <option value="0">0 Guests</option>
                ) : (
                  RSVP_DATA.guestOptions.map((label, index) => (
                    <option key={label} value={String(index + 1)}>
                      {label}
                    </option>
                  ))
                )}
              </select>
            </label>

            {/* Optional Message */}
            <label className="flex flex-col gap-gutter-sm w-full">
              <span className="font-label text-label-sm uppercase text-on-surface">
                Message or Dietary Notes (Optional)
              </span>
              <textarea
                rows={3}
                disabled={isSubmitting}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Share a warm note for the couple or any dietary preferences..."
                className="w-full px-gutter-md py-gutter-sm bg-surface text-on-surface placeholder:text-on-surface-variant border border-outline-variant rounded-sm font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none disabled:opacity-60"
              />
            </label>

            {errorMessage && (
              <p
                role="alert"
                className="px-gutter-md py-gutter-sm bg-error/10 border border-error/30 rounded-sm font-body text-body-md text-error"
              >
                {errorMessage}
              </p>
            )}

            <Button type="submit" disabled={isSubmitting} className="w-full disabled:opacity-70">
              <span className="font-label text-label-lg">
                {isSubmitting ? 'Sending RSVP...' : 'Send RSVP'}
              </span>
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
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-gutter-xs font-label text-label-sm uppercase text-primary underline underline-offset-4 hover:text-secondary transition-colors duration-state-change cursor-pointer"
                >
                  Dismiss
                </button>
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
