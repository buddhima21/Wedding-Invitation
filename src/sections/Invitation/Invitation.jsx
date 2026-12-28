import { Reveal } from '../../components/animations'
import { BotanicalDivider } from '../../components/common'
import { COUPLE, INVITATION_DATA } from '../../data'

export default function Invitation() {
  const familyRows = [
    {
      label: COUPLE.bride.parentsLabel,
      names: COUPLE.bride.parents,
    },
    {
      label: COUPLE.groom.parentsLabel,
      names: COUPLE.groom.parents,
    },
  ]

  return (
    <section
      id="invitation"
      className="py-section-sm md:py-section-lg bg-surface paper-grain border-b border-outline-variant"
    >
      <Reveal className="max-w-3xl mx-auto px-page-margin text-center flex flex-col items-center gap-gutter-lg">
        <BotanicalDivider />

        <span className="font-label text-label-lg uppercase text-on-surface-variant">
          {INVITATION_DATA.eyebrow}
        </span>

        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
          {INVITATION_DATA.heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg w-full pt-gutter-sm pb-gutter-sm border-y border-outline-variant">
          {familyRows.map((family) => (
            <div key={family.label} className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {family.label}
              </span>
              <p className="font-headline text-title-lg text-on-surface">
                {family.names}
              </p>
            </div>
          ))}
        </div>

        <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
          {INVITATION_DATA.message}
        </p>

        <p className="font-script text-script-lg text-secondary">
          {INVITATION_DATA.closing}
        </p>
      </Reveal>
    </section>
  )
}
