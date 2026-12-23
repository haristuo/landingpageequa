import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { getStatement, parseStatement, readToken } from '../abrechnung/statement.js'

const token = 'a'.repeat(64)
const config = { url: 'https://wnghdshwpvyzbyfaysrq.supabase.co', anonKey: 'fixture' }
const row = { title: 'Lunch', date: null, cents: 1001, settled: false }
const sample = { expiresAt: '2099-01-01T00:00:00Z', items: [row] }

test('Only an exact fragment works. Links, identity and amounts never enter the request URL', async () => {
  assert.equal(readToken({ hash: '#' + token }), token)
  assert.equal(readToken({ hash: '#' + token, search: '?id=1' }), null)
  for (const hash of ['', token, '#' + token + '&guest=2', '#short']) assert.equal(readToken({ hash }), null)
  let calls = 0
  const send = async (url, opts) => {
    calls++
    assert.equal(url, config.url + '/rest/v1/rpc/equa_guest_statement')
    assert.equal(opts.method, 'POST')
    assert.equal(opts.cache, 'no-store')
    assert.equal(opts.redirect, 'error')
    assert.equal(opts.credentials, 'omit')
    assert.equal(opts.referrerPolicy, 'no-referrer')
    assert.deepEqual(JSON.parse(opts.body), { p_token: token })
    return Response.json(sample)
  }
  assert.equal((await getStatement(token, config, undefined, send)).balance, 1001)
  assert.equal(await getStatement('bad', config, undefined, send), null)
  await assert.rejects(getStatement(token, { ...config, url: 'https://invalid.example' }, undefined, send))
  assert.equal(calls, 1)
})

test('Only unpaid rows affect the cent balance. Credit, settled shares and zero are distinct', () => {
  const { items, balance } = parseStatement({ ...sample, items: [
    { ...row, private: 'ignored' }, { ...row, cents: -1555 }, { ...row, settled: true },
  ] })
  assert.equal(balance, -554)
  assert.deepEqual(items[0], row)
  assert.equal(parseStatement({ ...sample, items: [{ ...row, settled: true }] }).balance, 0)
})

test('Expired and revoked links have no statement. Reject malformed money and server failures', async () => {
  assert.equal(parseStatement(sample, Date.parse(sample.expiresAt)), null)
  assert.equal(parseStatement(null), null)
  for (const cents of [NaN, 1.4, '0', Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => parseStatement({ ...sample, items: [{ ...row, cents }] }))
  }
  await assert.rejects(getStatement(token, config, undefined, async () => new Response(null, { status: 503 })))
})

test('Guest route has no tracker, caching, indexing, referrers or iframe embedding', async () => {
  const { headers } = JSON.parse(await readFile('vercel.json', 'utf8'))
  for (const path of ['/abrechnung/', '/abrechnung/:path*']) {
    const rules = Object.fromEntries(headers.find(h => h.source === path).headers.map(h => [h.key, h.value]))
    assert.match(rules['X-Robots-Tag'], /noindex/)
    assert.match(rules['Cache-Control'], /no-store/)
    assert.equal(rules['Referrer-Policy'], 'no-referrer')
    assert.match(rules['Content-Security-Policy'], /frame-ancestors 'none'/)
    assert.match(rules['Content-Security-Policy'], /script-src 'self';/)
  }
  const html = await readFile('abrechnung/index.html', 'utf8')
  assert.doesNotMatch(html, /analytics|tracker|src="https:|<img /)
})
