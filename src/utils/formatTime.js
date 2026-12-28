/**
 * Pads a non-negative integer to at least two digits (e.g. 8 -> "08").
 */
export function padTwoDigits(value) {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0')
}

/**
 * Computes remaining days, hours, minutes, and seconds until a target timestamp.
 */
export function getTimeRemaining(targetTimestamp, now = Date.now()) {
  const diff = Math.max(0, targetTimestamp - now)

  return {
    days: padTwoDigits(diff / (1000 * 60 * 60 * 24)),
    hours: padTwoDigits((diff / (1000 * 60 * 60)) % 24),
    minutes: padTwoDigits((diff / (1000 * 60)) % 60),
    seconds: padTwoDigits((diff / 1000) % 60),
  }
}
