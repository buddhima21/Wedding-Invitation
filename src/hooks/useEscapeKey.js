import { useEffect } from 'react'

/**
 * Invokes `onEscape` when the Escape key is pressed while `isActive` is true.
 */
export function useEscapeKey(isActive, onEscape) {
  useEffect(() => {
    if (!isActive) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onEscape()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isActive, onEscape])
}
