import { stripContactText } from '../lib/contactText.ts'
import type { Center } from '../types/center.ts'
import type { Therapist } from '../types/therapist.ts'


/** A card whose description is only the register line stays out of the index. Replace that line with real text to index it. */
export function centerIsFilled(center: Center): boolean {
  const text = stripContactText(center.description.he).trim()
  return text.length > 0 && !text.startsWith('הכתובת במאגר:')
}

export function therapistIsFilled(person: Therapist): boolean {
  return [person.description.he, person.summary.he].join('').trim().length > 0
}
