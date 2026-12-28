import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useEscapeKey } from '../../hooks'
import { SECTION_EASE } from '../animations/constants'

/**
 * Accessible modal overlay powered by Framer Motion with Escape and backdrop dismissal.
 */
export function Modal({
  isOpen,
  onClose,
  ariaLabel,
  backdropClassName = 'bg-primary/70',
  children,
}) {
  useEscapeKey(isOpen, onClose)

  useEffect(() => {
    if (!isOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: SECTION_EASE }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose()
            }
          }}
          className={`fixed inset-0 z-50 flex items-center justify-center p-gutter-lg ${backdropClassName}`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
