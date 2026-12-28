const RSVP_ENDPOINT = import.meta.env.VITE_RSVP_SHEET_URL?.trim() || ''

/**
 * Submits an RSVP entry to the configured Google Apps Script Web App URL.
 * Uses `text/plain;charset=utf-8` so browsers skip CORS OPTIONS preflight,
 * which Google Apps Script does not handle.
 */
export async function submitRsvp(payload) {
  if (!RSVP_ENDPOINT) {
    throw new Error(
      'RSVP sheet URL is not configured yet. Please set VITE_RSVP_SHEET_URL in your .env file.'
    )
  }

  const response = await fetch(RSVP_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error(`Could not save your RSVP (HTTP ${response.status}).`)
  }

  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    const result = await response.json()
    if (result && result.ok === false) {
      throw new Error(result.error || 'Could not save your RSVP.')
    }
    return result
  }

  return { ok: true }
}
