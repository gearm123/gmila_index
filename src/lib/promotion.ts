import { centers } from '../data/centers.ts'
import { therapists } from '../data/therapists.ts'
import { centersForTopic, type Topic } from '../seo/topics.ts'
import type { Center, Promotion } from '../types/center.ts'
import { programGroup } from './centers.ts'
import { cityPathSlug } from './paths.ts'

const PINNED_LIMIT = 3
const SPOTLIGHT_LIMIT = 4

export function isPromoted(item: { promotion?: Promotion }): boolean {
  return !!item.promotion && item.promotion.until >= __BUILD_DATE__
}

export function isPromotedId(id: string): boolean {
  return [...centers, ...therapists].some((item) => item.id === id && isPromoted(item))
}

/** Seeded by the build, so the prerendered file and the browser agree on the order. */
function shuffled(list: Center[]): Center[] {
  let state = __BUILD_SEED__
  const next = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
  const out = list.slice()
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

function active(): Center[] {
  return shuffled(centers.filter(isPromoted))
}

function spotlight(): Center[] {
  return active().filter((center) => center.promotion?.tier === 'spotlight')
}

export function homePromoted(): Center[] {
  return spotlight().slice(0, SPOTLIGHT_LIMIT)
}

export function directoryPromoted(): Center[] {
  return active().slice(0, PINNED_LIMIT)
}

export function topicPromoted(topic: Topic): Center[] {
  if (topic.group !== 'city' && topic.group !== 'focus' && topic.group !== 'program') return []
  const own = new Set(centersForTopic(topic).map((center) => center.id))
  return active()
    .filter((center) => {
      const chosen = topic.group === 'city' ? center.promotion?.cities : center.promotion?.types
      if (!chosen?.length) return own.has(center.id)
      if (topic.group !== 'city') return chosen.includes(topic.slug)
      return (topic.cityIds ?? []).some((id) => chosen.includes(cityPathSlug(id)))
    })
    .slice(0, PINNED_LIMIT)
}

/** A non-promoted center page gives its first similar slot to a matching spotlight center. */
export function withPromotedSimilar(center: Center, related: Center[]): Center[] {
  if (isPromoted(center)) return related
  const city = cityPathSlug(center.cityId)
  const tags: string[] = [...center.focus, programGroup(center)]
  const match = spotlight().find((item) => {
    const { cities, types } = item.promotion!
    const inCity = cities?.length ? cities.includes(city) : cityPathSlug(item.cityId) === city
    return inCity && (!types?.length || types.some((type) => tags.includes(type)))
  })
  if (!match) return related
  return [match, ...related.filter((item) => item.id !== match.id)].slice(0, Math.max(related.length, 1))
}
