/**
 * Centered editorial section heading with eyebrow label, display title, and optional description.
 */
export function SectionHeading({ eyebrow, title, subtitle, className = '' }) {
  return (
    <div className={`text-center flex flex-col items-center gap-gutter-sm ${className}`}>
      <span className="font-label text-label-lg uppercase text-on-surface-variant">
        {eyebrow}
      </span>
      <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="font-body text-body-md text-on-surface-variant max-w-prose">
          {subtitle}
        </p>
      )}
    </div>
  )
}
