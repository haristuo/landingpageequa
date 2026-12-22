import test from 'node:test'
import assert from 'node:assert/strict'
import { confirmChange, readLink } from '../konto/confirmation.js'

const origin = 'https://useequa.com/konto/'
const cfg = { url: 'https://wnghdshwpvyzbyfaysrq.supabase.co', anonKey: 'fixture' }
const token = 'b'.repeat(56)

test('Only a matching change fragment can start confirmation', () => {
  for (const role of ['bisher','neu']) {
    for (const hash of [token,'pkce_' + token]) {
      assert.deepEqual(readLink(new URL(origin+'#'+role+'='+hash)), {state:role,hash})
    }
  }
  for (const v of ['#neu=short','?neu='+token,'#access_token='+token,'#bisher='+token+'&next=offsite', '#recovery='+token,'#error_code=otp_expired']) {
    assert.equal(readLink(new URL(origin+v)).hash, undefined)
  }
  assert.equal(readLink(new URL(origin+'?code=x')).state, 'unknown')
  assert.equal(readLink(new URL(origin+'#error=expired')).state, 'expired')
  assert.equal(readLink(new URL(origin)).state, 'home')
})

test('Uses only the fixed Auth endpoint and never stores a session', async () => {
  let calls = 0
  const verify = async (target, options) => {
    calls++
    assert.equal(target, cfg.url+'/auth/v1/verify')
    assert.deepEqual(JSON.parse(options.body), {type:'email_change',token_hash:token})
    assert.equal(options.credentials,'omit')
    assert.equal(options.redirect,'error')
    assert.equal(options.referrerPolicy,'no-referrer')
    assert.equal(options.method,'POST')
    return Response.json({user:{id:'fixture',email:'test@example.invalid'},access_token:'never-return'})
  }
  assert.equal(await confirmChange(token, cfg, verify),'done')
  assert.equal(await confirmChange(token, {...cfg,url:'https://example.invalid'}, verify),'unknown')
  assert.equal(await confirmChange(null, cfg, verify),'unknown')
  assert.equal(calls,1)
})

test('First confirmation, expired links, outages and unexpected responses are distinct',async () => {
  for (const [status,result,expected] of [
    [200,{code:'200',msg:'Confirmation link accepted.'},'pending'],
    [200,{},'unknown'], [200,{user:{id:123}},'unknown'], [403,{},'expired'],
    [429,{},'limited'], [503,{},'retry'],
  ]) assert.equal(await confirmChange(token,cfg,async()=>Response.json(result,{status})),expected)
  assert.equal(await confirmChange(token,cfg,async()=>{throw Error('offline')}),'retry')
})
