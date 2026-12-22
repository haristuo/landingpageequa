import { url, anonKey } from './publicConfig.js'
import { mailAction } from './mail.js'

export const waitlistConfigured = Boolean(url && anonKey)

export async function registerEmail(email, updates = false, lang = 'de') {
  const result = await mailAction({ action:'request', email, news:updates, lang }, { url, anonKey })
  return { error: result !== 'pending' }
}
