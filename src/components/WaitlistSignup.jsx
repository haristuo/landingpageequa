import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { motion as Motion, AnimatePresence } from 'framer-motion'
import { waitlistConfigured, registerEmail } from '../lib/supabase'
import { useLang } from '../LanguageContext'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/


const STATES = {
  idle: 'idle',
  loading: 'loading',
  success: 'success',
  invalid: 'invalid',
  error: 'error',
}

export function WaitlistSignup() {
  const [updates, setUpdates] = useState(false)
  const [email, setEmail] = useState('')
  const [state, setState] = useState(STATES.idle)
  const { t, lang } = useLang()
  const address = 'info@useequa.com'
  const mailto = `mailto:${address}?subject=${encodeURIComponent(t.waitlist.emailSubject)}&body=${encodeURIComponent(t.waitlist.emailBody)}`

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (state === STATES.loading) return

    if (!EMAIL_REGEX.test(email.trim())) {
      setState(STATES.invalid)
      return
    }

    setState(STATES.loading)

    try {
      const { error } = await registerEmail(email.trim().toLowerCase(), updates, lang)

      if (error) {
        setState(STATES.error)
        return
      }

      setState(STATES.success)
      setEmail('')
    } catch {
      setState(STATES.error)
    }
  }

  if (state === STATES.success) {
    return (
      <Motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        role="status"
        className="w-full max-w-[420px]"
      >
        <p className="text-2xl font-bold">{t.waitlist.success}</p>
        <p className="mt-2 text-[#3d4446]">{t.waitlist.successSub}</p>
        <button type="button" className="mt-4 underline" onClick={() => setState(STATES.idle)}>
          {lang === 'de' ? 'Adresse erneut eingeben' : 'Enter an address again'}
        </button>
      </Motion.div>
    )
  }

  if (!waitlistConfigured) {
    return (
      <div className="w-full max-w-[420px]">
        <a href={mailto} className="pill mint">
          {t.waitlist.emailCta} <ArrowUpRight size={20} />
        </a>
        <p className="mt-4 text-sm text-[#3d4446]">
          {t.waitlist.emailHint}{' '}
          <a className="underline" href={mailto}>
            {address}
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <Motion.form
      onSubmit={handleSubmit}
      className="join-form"
      noValidate
      aria-busy={state === STATES.loading}
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <div className="join-field">
        <input
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          aria-invalid={state === STATES.invalid}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (state !== STATES.idle) setState(STATES.idle)
          }}
          placeholder={t.waitlist.placeholder}
          disabled={state === STATES.loading}
          aria-label={t.waitlist.aria}
        />
        <button
          type="submit"
          disabled={state === STATES.loading}
          className="pill mint"
          aria-label={t.waitlist.button}
        >
          {state === STATES.loading ? (
            <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
          ) : (
            <>
              {t.waitlist.button}
              <ArrowUpRight size={18} />
            </>
          )}
        </button>
      </div>

      <label className="updates">
        <input
          type="checkbox"
          checked={updates}
          disabled={state === STATES.loading}
          onChange={(e) => setUpdates(e.target.checked)}
        />
        {lang === 'de'
          ? 'Ich möchte auch regelmäßige Produktupdates per E-Mail. Jederzeit widerrufbar.'
          : 'I also want regular product updates by email. I can unsubscribe at any time.'}
      </label>
      <AnimatePresence mode="wait">
        {state === STATES.invalid && (
          <Motion.p
            key="invalid"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            className="mt-3 text-sm"
          >
            {t.waitlist.invalidEmail}
          </Motion.p>
        )}
        {state === STATES.error && (
          <Motion.p
            key="error"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            className="mt-3 text-sm"
          >
            {t.waitlist.error}{' '}
            <a className="underline" href={mailto}>
              {t.waitlist.emailCta}
            </a>
          </Motion.p>
        )}
      </AnimatePresence>

      {state === STATES.idle && <p className="mt-3 text-sm">{t.waitlist.join}</p>}
    </Motion.form>
  )
}
