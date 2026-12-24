import test from 'node:test'
import assert from 'node:assert/strict'
import { readMailLink, mailAction } from '../src/lib/mail.js'
const host = 'https://useequa.com/konto/'
const cfg = {url:'https://wnghdshwpvyzbyfaysrq.supabase.co', anonKey:'unit'}
const code = '00000000-0000-4000-8000-000000000001'
test('Only explicit confirmation or unsubscribe actions in the fragment',()=>{
  for (const action of ['join','news','stop','leave']) {
    assert.deepEqual(readMailLink(new URL(host+'#'+action+'-en='+code)),{state:action,action,en:true,hash:code})
  }
  for(const path of ['?join='+code,'#news=abc','#join='+code+'&next=x','#neu='+code,'?x=1#stop='+code]){
    assert.equal(readMailLink(new URL(host+path)),null)
  }
})
test('Consent and unsubscribe cannot be confused and token remains private',async()=>{
  for (const action of ['join','news','stop','leave']) {
    const result = ['stop','leave'].includes(action)?'stopped':'joined'
    assert.equal(await mailAction({action,code},cfg,async (url,req)=>{
      assert.equal(url,cfg.url+'/functions/v1/equa-mail')
      assert.equal(req.method,'POST')
      assert.equal(new Headers(req.headers).get('apikey'),cfg.anonKey)
      assert.equal(new Headers(req.headers).has('authorization'),false)
      assert.equal(req.referrerPolicy,'no-referrer')
      assert.deepEqual(JSON.parse(req.body),{action,code})
      return Response.json({result})
    }),result)
  }
  assert.equal(await mailAction({action:'news',code},cfg,async()=>Response.json({result:'stopped'})),'invalid')
  assert.equal(await mailAction({action:'news',code},cfg,async()=>{throw Error('offline')}),'retry')
})
test('browser bundle uses a publishable key for the site project',async()=>{
  const {url,anonKey}=await import('../src/lib/publicConfig.js')
  assert.equal(url,cfg.url)
  assert.ok(/^sb_publishable_[a-zA-Z0-9_-]{20,}$/.test(anonKey))
})
