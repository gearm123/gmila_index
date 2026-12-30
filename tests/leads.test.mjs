import assert from 'node:assert/strict'
import { test } from 'node:test'
import { sendLead } from '../src/lib/leads.ts'

globalThis.window = { location: { href: 'https://gmila-rehab.com/he/' } }

const lead = { service: 's', name: 'n', phone: '0500000000', email: '', who: 'w', message: '', centerName: '', centerId: '' }

async function send(response) {
  const calls = []
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init })
    return response
  }
  return { ok: await sendLead(lead, ''), calls }
}

test('posts the lead form to /he/contact/ and accepts a direct 200', async () => {
  const { ok, calls } = await send({ ok: true, redirected: false })
  assert.equal(ok, true)
  assert.equal(calls[0].url, '/he/contact/')
  assert.equal(calls[0].init.method, 'POST')
  assert.equal(new URLSearchParams(calls[0].init.body).get('form-name'), 'lead-capture')
})

test('a redirected 200 is a failure', async () => {
  const { ok } = await send({ ok: true, redirected: true })
  assert.equal(ok, false)
})
