import { useState } from 'react'
import { motion as Motion, AnimatePresence } from 'framer-motion'
import { supabase } from '../lib/supabase'
import { useLang } from '../LanguageContext'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const WAITLIST_STORAGE_KEY = 'equa_waitlist_joined_v1'

const STATES = {
  idle: 'idle',
  loading: 'loading',
  success: 'success',
  duplicate: 'duplicate',
  invalid: 'invalid',
  error: 'error',
}

export function WaitlistSignup() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState(() => {
    try {
      const previous = JSON.parse(localStorage.getItem(WAITLIST_STORAGE_KEY))
      if (previous?.joined === true) return STATES.success
    } catch {
      // Storage may be unavailable or contain invalid data.
    }
    return STATES.idle
  })
  const { t } = useLang()
  const address = 'info@useequa.com'
  const mailto = `mailto:${address}?subject=${encodeURIComponent(t.waitlist.emailSubject)}&body=${encodeURIComponent(t.waitlist.emailBody)}`

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!email.trim()) return

    if (!EMAIL_REGEX.test(email.trim())) {
      setState(STATES.invalid)
      return
    }

    setState(STATES.loading)

    try {
      const { error } = await supabase.from('waitlist').insert({
        email: email.trim().toLowerCase(),
        source: 'landingpage',
      })

      if (error) {
        console.error('[Waitlist] Supabase error:', error)
        if (error.code === '23505') {
          setState(STATES.duplicate)
        } else if (error.code === '42P01' || error.message?.includes('does not exist')) {
          setState(STATES.error)
          console.error('[Waitlist]', t.waitlist.tableError)
        } else {
          setState(STATES.error)
        }
        return
      }

      try {
        localStorage.setItem(
          WAITLIST_STORAGE_KEY,
          JSON.stringify({
            joined: true,
            joinedAt: new Date().toISOString(),
          })
        )
      } catch {
        // ignore storage errors (private mode etc.)
      }

      setState(STATES.success)
      setEmail('')
    } catch (err) {
      console.error('[Waitlist] Error:', err)
      setState(STATES.error)
    }
  }

  if (state === STATES.success) {
    return (
      <Motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-[420px] mx-auto text-center"
      >
        <p className="text-2xl font-heading font-bold text-[#1e2324]">
          {t.waitlist.success}
        </p>
        <p className="mt-2 text-[#3d4446]">
          {t.waitlist.successSub}
        </p>
      </Motion.div>
    )
  }

  if (!supabase) {
    return (
      <div className="w-full max-w-[420px] text-center">
        <a
          href={mailto}
          className="inline-flex items-center justify-center rounded-2xl bg-[#047857] hover:bg-[#065f46] px-6 py-4 font-semibold text-white shadow-lg transition-colors"
        >
          {t.waitlist.emailCta}
        </a>
        <p className="mt-4 text-sm text-[#3d4446]">
          {t.waitlist.emailHint} <a className="underline" href={mailto}>{address}</a>.
        </p>
      </div>
    )
  }

  return (
    <Motion.form
      onSubmit={handleSubmit}
      className="w-full max-w-[420px] mx-auto"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (state !== STATES.idle) setState(STATES.idle)
          }}
          placeholder={t.waitlist.placeholder}
          disabled={state === STATES.loading}
          className="flex-1 min-w-0 px-5 py-4 rounded-2xl border border-[#e5e2dc] bg-white text-[#1e2324] placeholder-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#10b981]/50 focus:border-[#10b981]/40 transition-all shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
          aria-label={t.waitlist.aria}
        />
        <button
          type="submit"
          disabled={state === STATES.loading}
          className="px-8 py-4 rounded-2xl font-semibold text-white bg-[#10b981] hover:bg-[#059669] shadow-[0_4px_16px_rgba(16,185,129,0.35)] hover:shadow-[0_6px_20px_rgba(16,185,129,0.4)] transition-all min-h-[56px] flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {state === STATES.loading ? (
            <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
          ) : (
            t.waitlist.button
          )}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {state === STATES.invalid && (
          <Motion.p
            key="invalid"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 text-sm text-red-600"
          >
            {t.waitlist.invalidEmail}
          </Motion.p>
        )}
        {state === STATES.duplicate && (
          <Motion.p
            key="duplicate"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 text-sm text-amber-600"
          >
            {t.waitlist.duplicate}
          </Motion.p>
        )}
        {state === STATES.error && (
          <Motion.p
            key="error"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 text-sm text-red-600"
          >
            {t.waitlist.error} <a className="underline" href={mailto}>{t.waitlist.emailCta}</a>
          </Motion.p>
        )}
      </AnimatePresence>

      <p className="mt-4 text-sm text-[#6b7280]">
        {t.waitlist.join}
      </p>
    </Motion.form>
  )
}
