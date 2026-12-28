import { useEffect, useState } from 'react'
import { getTimeRemaining } from '../utils'

/**
 * Subscribes to a 1-second interval and returns formatted countdown units.
 */
export function useCountdown(targetTimestamp) {
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeRemaining(targetTimestamp)
  )

  useEffect(() => {
    const update = () => setTimeLeft(getTimeRemaining(targetTimestamp))
    update()

    const timerId = window.setInterval(update, 1000)
    return () => window.clearInterval(timerId)
  }, [targetTimestamp])

  return timeLeft
}
