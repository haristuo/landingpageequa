// Only the mailbox role and a single-use Supabase hash belong in the fragment.
// Do not forward arbitrary redirect targets or accept other Auth operations.
export function readLink(location) {
  const match = /^#(bisher|neu)=((?:pkce_)?[a-f0-9]{56,64})$/i.exec(location.hash)
  if (match) return { state: match[1].toLowerCase(), hash: match[2] }
  const params = new URLSearchParams(location.search)
  const fragment = new URLSearchParams(location.hash.slice(1))
  if (params.has('error') || fragment.has('error') || params.has('error_code') || fragment.has('error_code')) {
    return { state: 'expired' }
  }
  // Old Supabase GET links or other callbacks must never report an unverified success.
  if (fragment.has('message') || params.has('message')) return { state: 'pending' }
  return { state: location.hash || location.search ? 'unknown' : 'home' }
}

export async function confirmChange(hash, config, request = fetch) {
  if (!hash || !config.anonKey || config.url !== 'https://wnghdshwpvyzbyfaysrq.supabase.co') return 'unknown'
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    const response = await request(config.url + '/auth/v1/verify', {
      method: 'POST', credentials: 'omit', redirect: 'error', cache: 'no-store',
      signal: controller.signal, referrerPolicy: 'no-referrer',
      headers: { apikey: config.anonKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'email_change', token_hash: hash }),
    })
    if (response.status === 429) return 'limited'
    if (response.status >= 500) return 'retry'
    if (!response.ok) return 'expired'
    // Supabase returns a message after one confirmation, a user after both.
    // The browser is only a verifier. Never save or reuse the resulting session.
    const result = await response.json()
    if (result?.user?.id && result.user.email && !result.user.new_email) return 'done'
    if (String(result?.code) === '200' && result?.msg) return 'pending'
    return 'unknown'
  } catch {
    return 'retry'
  } finally {
    clearTimeout(timer)
  }
}
