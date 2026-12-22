import { url, anonKey } from './publicConfig.js'

export const waitlistConfigured = Boolean(url && anonKey)

let client
export async function registerEmail(email, updates = false) {
  const { createClient } = await import('@supabase/supabase-js')
  client ??= createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  })
  return client
    .from('waitlist')
    .insert({ email, source: updates ? 'landingpage_updates_v1' : 'landingpage' })
}
