import { Reveal } from '../../components/animations'
import { SectionHeading } from '../../components/common'
import { EVENT_DETAILS } from '../../data'

export default function EventDetails() {
  return (
    <section id="events" className="py-section-sm md:py-section-lg bg-surface">
      <div className="max-w-5xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <Reveal>
          <SectionHeading
            eyebrow="Schedule & Venues"
            title="Wedding Event Details"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
          {EVENT_DETAILS.map((event, index) => (
            <Reveal key={event.id} delay={index * 0.1} className="h-full">
              <article className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-xl text-center flex flex-col items-center gap-gutter-md h-full">
                <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center border border-outline-variant">
                  <span
                    className="material-symbols-outlined text-title-lg text-on-surface"
                    aria-hidden="true"
                  >
                    {event.icon}
                  </span>
                </div>

                <header className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {event.eyebrow}
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {event.venue}
                  </h3>
                </header>

                <div className="flex flex-col gap-gutter-sm text-on-surface-variant">
                  <p className="font-body text-body-md text-on-surface">
                    {event.dateTime}
                  </p>
                  <p className="font-body text-body-md">{event.address}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
