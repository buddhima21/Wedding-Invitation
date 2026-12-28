import { motion } from 'framer-motion'
import { SECTION_EASE } from './constants'

/**
 * Scroll-triggered fade-and-rise reveal wrapper using the editorial easing curve.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 20,
  duration = 0.6,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration, delay, ease: SECTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
