import { Reveal } from '../../components/animations'
import { SectionHeading } from '../../components/common'
import { COUPLE } from '../../data'
import { useCountdown } from '../../hooks'

export default function Countdown() {
  const { days, hours, minutes, seconds } = useCountdown(COUPLE.targetTimestamp)

  const units = [
    { id: 'days', label: 'Days', value: days },
    { id: 'hours', label: 'Hours', value: hours },
    { id: 'minutes', label: 'Minutes', value: minutes },
    { id: 'seconds', label: 'Seconds', value: seconds },
  ]

  return (
    <section
      id="countdown"
      className="py-section-sm md:py-section-lg bg-surface-container border-y border-outline-variant"
    >
      <Reveal className="max-w-4xl mx-auto px-page-margin text-center flex flex-col items-center gap-gutter-lg">
        <SectionHeading
          eyebrow="Counting the Moments"
          title='Until We Say "I Do"'
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md md:gap-gutter-xl w-full pt-gutter-sm">
          {units.map((unit) => (
            <div
              key={unit.id}
              className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex flex-col items-center gap-gutter-xs"
            >
              <span className="font-display text-display-md-mobile md:text-display-md text-on-surface tabular-nums">
                {unit.value}
              </span>
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
