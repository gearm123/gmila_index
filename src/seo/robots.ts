import { PRIVATE_FACET_NAMES } from './facets.ts'

/**
 * Crawl rules for the public directory.
 * Numbered lists stay at /centers/page/2/. A city stays at /rehab/haifa/.
 * Admin, internal search, and filter queries are blocked.
 */
/** Named so the policy is explicit. They share the group below, so they follow the same rules as everyone. */
const AI_CRAWLERS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Google-Extended']

export function robotsTxt(origin: string): string {
  const filters = PRIVATE_FACET_NAMES.filter((name) => name !== 'q')
  const lines = [
    'User-agent: *',
    ...AI_CRAWLERS.map((name) => `User-agent: ${name}`),
    'Allow: /',
    '',
    'Disallow: /admin',
    '',
    'Disallow: /search',
    'Disallow: /*?q=',
    'Disallow: /*&q=',
    '',
  ]

  for (const name of filters) {
    lines.push(`Disallow: /*?${name}=`)
    lines.push(`Disallow: /*&${name}=`)
  }

  lines.push('')
  const host = (origin.trim() || 'https://gmila-rehab.com').replace(/\/$/, '')
  if (host) lines.push(`Sitemap: ${host}/sitemap.xml`, '')

  return `${lines.join('\n')}\n`
}
