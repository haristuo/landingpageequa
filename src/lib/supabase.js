const envUrl = import.meta.env.VITE_SUPABASE_URL
const envAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Fallback (public) config so the waitlist works even if Vercel env vars are missing.
// The anon key is meant to be shipped to the browser (RLS must protect access).
const fallbackUrl = 'https://wnghdshwpvyzbyfaysrq.supabase.co'
const fallbackAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InduZ2hkc2h3cHZ5emJ5ZmF5c3JxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxMDg1MjgsImV4cCI6MjA4ODY4NDUyOH0.EgBO8pz2DnnEkrXOuA_CE9vRJMfoCmXy-B71Eqnilpg'

// Keep the URL and public anon key from the same project.
const configured = envUrl || envAnonKey
const url = configured ? envUrl : fallbackUrl
const anonKey = configured ? envAnonKey : fallbackAnonKey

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
