import { useState, useEffect } from 'react'
import { allowed, counterBody, funnel } from './statistics'
import { url, anonKey } from './publicConfig'

function count(lang, id, step) {
  const body = counterBody(lang, id, step)
  if (!body || !allowed('calculators') || !anonKey || url !== 'https://wnghdshwpvyzbyfaysrq.supabase.co') return
  fetch(url + '/rest/v1/rpc/equa_web_count', {
    method: 'POST', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer',
    redirect: 'error', keepalive: true,
    headers: { apikey: anonKey, 'content-type': 'application/json' },
    body,
  }).catch(() => { /* Never block a calculation or retry a counter. */ })
}

export function useCalculatorStats(id, lang, state, valid) {
  const [steps] = useState(() => funnel((code, step) => count(code, id, step)))
  useEffect(() => {
    if (!valid) return
    const timeout = setTimeout(() => {
      if (allowed('calculators')) steps.valid()
    }, 600)
    return () => clearTimeout(timeout)
  }, [state, valid, steps])
  return {
    edit() { if (allowed('calculators')) steps.edit(lang) },
    reset() { steps.reset() },
    share() { if (allowed('calculators')) steps.share() },
  }
}
