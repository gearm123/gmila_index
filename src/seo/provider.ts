import type { Lang } from '../i18n/copy.ts'
import { programGroup } from '../lib/centers.ts'
import { localePath } from '../lib/locale.ts'
import type { Center } from '../types/center.ts'
import type { Therapist } from '../types/therapist.ts'
import { absoluteUrl } from './site.ts'

export function publishedHours(text: string): string | undefined {
  return text.trim() || undefined
}

function postalAddress(street: string, city: string): Record<string, unknown> {
  return {
    '@type': 'PostalAddress',
    ...(street.trim() ? { streetAddress: street.trim() } : {}),
    ...(city.trim() ? { addressLocality: city.trim() } : {}),
    addressCountry: 'IL',
  }
}

export function centerSchemaType(center: Center): 'MedicalClinic' | 'MedicalBusiness' {
  return programGroup(center) === 'clinic' ? 'MedicalClinic' : 'MedicalBusiness'
}

export function therapistSchemaType(person: Therapist): 'Person' | 'MedicalClinic' {
  return person.id === 'tamir-institute' || person.institute ? 'MedicalClinic' : 'Person'
}

export function providerPageUrl(path: string, lang: Lang): string {
  return absoluteUrl(localePath(path, lang))
}

export function providerId(pageUrl: string): string {
  return `${pageUrl}#provider`
}

export function providerItemList(
  name: string,
  entries: { name: string; url: string }[],
): Record<string, unknown> | null {
  if (entries.length === 0) return null
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: entries.length,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    itemListElement: entries.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: entry.url,
      name: entry.name,
    })),
  }
}

function links(values: string[]): string | string[] | undefined {
  const unique = [...new Set(values.map((value) => value.trim()).filter(Boolean))]
  if (unique.length === 0) return undefined
  return unique.length === 1 ? unique[0] : unique
}

export function centerFaqJsonLd(items: NonNullable<Center['faq']>, lang: Lang) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q[lang],
      acceptedAnswer: { '@type': 'Answer', text: item.a[lang] },
    })),
  }
}

/**
 * A clinic is a MedicalClinic. Every other program is a MedicalBusiness.
 * Both are LocalBusiness types. A field the card left empty is left out.
 */
export function centerProviderJsonLd(center: Center, lang: Lang, path: string): Record<string, unknown> {
  const hours = publishedHours(center.hours[lang])
  const sameAs = links(center.social.map((link) => link.url))
  const url = providerPageUrl(path, lang)
  const photo = center.images.find((src) => src.startsWith('https://') || src.startsWith('/images/opt/'))
  return {
    '@type': ['LocalBusiness', centerSchemaType(center)],
    '@id': providerId(url),
    name: center.name[lang],
    ...(center.altNames?.length ? { alternateName: center.altNames } : {}),
    description: center.summary[lang],
    url: center.website.trim() || url,
    mainEntityOfPage: url,
    ...(photo ? { image: photo.startsWith('/') ? absoluteUrl(photo) : photo } : {}),
    ...(sameAs ? { sameAs } : {}),
    address: postalAddress(center.address[lang], center.city[lang]),
    ...(Number.isFinite(center.lat)
      ? { geo: { '@type': 'GeoCoordinates', latitude: center.lat, longitude: center.lng } }
      : {}),
    ...(hours ? { openingHours: hours } : {}),
  }
}

/** A named clinician is a Person. An institute listed with the therapists is a clinic. */
export function therapistProviderJsonLd(person: Therapist, lang: Lang, path: string): Record<string, unknown> {
  const hours = publishedHours(person.hours[lang])
  const sameAs = links([person.website])
  const url = providerPageUrl(path, lang)
  const shared = {
    '@id': providerId(url),
    name: person.name[lang],
    description: person.summary[lang],
    url,
    ...(person.phone.trim() ? { telephone: person.phone.trim() } : {}),
    ...(person.image?.startsWith('https://') ? { image: person.image } : {}),
    ...(person.email.trim() ? { email: person.email.trim() } : {}),
    ...(sameAs ? { sameAs } : {}),
    address: postalAddress(person.address[lang], person.city[lang]),
  }
  if (therapistSchemaType(person) === 'MedicalClinic') {
    return {
      '@type': 'MedicalClinic',
      ...shared,
      ...(hours ? { openingHours: hours } : {}),
    }
  }
  return {
    '@type': 'Person',
    ...shared,
    ...(person.credential[lang].trim() ? { jobTitle: person.credential[lang].trim() } : {}),
    ...(hours
      ? { hoursAvailable: { '@type': 'OpeningHoursSpecification', description: hours } }
      : {}),
  }
}
