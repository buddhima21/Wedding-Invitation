const VARIANT_CLASSES = {
  primary:
    'bg-primary text-on-primary border border-primary hover:bg-on-secondary focus-visible:outline-secondary',
  outline:
    'bg-surface-container-low text-on-surface border border-secondary hover:bg-surface focus-visible:outline-primary',
}

/**
 * Design-system button supporting primary and outline (with-icon) variants.
 */
export function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-xl py-gutter-md rounded-sm transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 uppercase cursor-pointer ${VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
