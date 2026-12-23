// Copy the approved, bilingual native text without adding a network dependency to the build.
import { readFile, writeFile } from 'node:fs/promises'
import { legalContacts } from '../src/legalContacts.js'
import assert from 'node:assert/strict'
const input = process.argv[2]
assert.ok(input, 'Expected a path to mobile/src/lib/privacy.json')
const policy = JSON.parse(await readFile(input, 'utf8'))
assert.equal(policy.de.length, policy.en.length)
for (const lang of ['de', 'en']) {
  const [contact, ...sections] = policy[lang]
  for (const field of Object.values(legalContacts.datenschutz))
    assert.ok(contact[1].includes(field))
  assert.ok(
    sections.every(
      (row) => row.length === 2 && row.every((s) => typeof s === 'string' && s.trim()),
    ),
  )
  policy[lang] = sections
}
await writeFile(
  new URL('../src/app-privacy.json', import.meta.url),
  JSON.stringify(policy, null, 2) + '\n',
)
