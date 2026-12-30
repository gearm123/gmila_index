// Reads the built site: run after `npm run build`.
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { citySections } from '../src/seo/citySections.ts'

const page = (path) => `dist/he${path}index.html`

test('city sections sit above the city counts, link to built pages, and appear nowhere else', () => {
  for (const [slug, { heading, items }] of Object.entries(citySections)) {
    const html = readFileSync(page(`/rehab/${slug}/`), 'utf8')
    const start = html.indexOf(`<h2>${heading}</h2>`)
    assert.ok(start > 0 && start < html.indexOf('<h2>כמה מסגרות יש</h2>'), slug)
    for (const part of items.flat()) {
      if (typeof part === 'string') continue
      assert.ok(existsSync(page(part[1])), part[1])
      assert.ok(html.slice(start).includes(`href="/he${part[1]}"`), part[1])
    }
  }
  const others = readdirSync('dist/he/rehab').filter((slug) => !(slug in citySections) && existsSync(page(`/rehab/${slug}/`)))
  for (const slug of others) assert.ok(!readFileSync(page(`/rehab/${slug}/`), 'utf8').includes('איזו מסגרת מתאימה ב'), slug)
})
