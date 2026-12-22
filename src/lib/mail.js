const project = 'https://wnghdshwpvyzbyfaysrq.supabase.co'
export function readMailLink(location) {
  if (location.search) return null
  const match = /^#(join|news|stop|leave)(-en)?=([\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12})$/.exec(location.hash)
  return match && { state: match[1], action: match[1], en: Boolean(match[2]), hash: match[3] }
}

export async function mailAction(payload, {url, anonKey}, request = fetch) {
  if (url !== project || !anonKey) return 'retry'
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    const response = await request(project + '/functions/v1/equa-mail', {
      method: 'POST', credentials: 'omit', redirect: 'error', cache: 'no-store',
      signal: controller.signal, referrerPolicy: 'no-referrer',
      headers: { apikey: anonKey, authorization: 'Bearer ' + anonKey, 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (response.status === 429) return 'limited'
    if (!response.ok) return 'retry'
    const {result} = await response.json()
    const expected = {request:'pending', join:'joined', news:'joined', leave:'stopped', stop:'stopped'}
    return expected[payload.action] === result && result ? result : 'invalid'
  } catch {
    return 'retry'
  } finally { clearTimeout(timer) }
}
