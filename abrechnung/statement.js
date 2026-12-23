export function readToken({ hash, search }) {
  return !search && /^#[0-9a-f]{64}$/.test(hash) ? hash.slice(1) : null
}

export function parseStatement(data, now = Date.now()) {
  if (data === null) return null
  const expires = Date.parse(data?.expiresAt)
  if (!Number.isFinite(expires) || !Array.isArray(data.items) || !data.items.length) throw Error('statement')
  if (expires <= now) return null
  let balance = 0
  const items = data.items.map(({ title, date, settled, cents }) => {
    if (typeof title !== 'string' || (date !== null && !Number.isFinite(Date.parse(date))) ||
        typeof settled !== 'boolean' || !Number.isSafeInteger(cents)) throw Error('item')
    if (!settled) balance += cents
    if (!Number.isSafeInteger(balance)) throw Error('balance')
    return { title, date, settled, cents }
  })
  return { expires, items, balance }
}

export async function getStatement(token, { url, anonKey }, signal, request = fetch) {
  if (!token || !/^[0-9a-f]{64}$/.test(token)) return null
  if (url !== 'https://wnghdshwpvyzbyfaysrq.supabase.co' || !anonKey) throw Error('configuration')
  const response = await request(url + '/rest/v1/rpc/equa_guest_statement', {
    method: 'POST', credentials: 'omit', cache: 'no-store', redirect: 'error',
    referrerPolicy: 'no-referrer', signal,
    headers: { apikey: anonKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_token: token }),
  })
  if (!response.ok) throw Error('request')
  return parseStatement(await response.json())
}
