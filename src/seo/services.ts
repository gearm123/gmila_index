import type { LeadService } from '../components/LeadForm.tsx'

type ServiceCard = { key: Exclude<LeadService, 'other'>; title: string; text: string }

export const serviceCards: Record<'he' | 'en', ServiceCard[]> = {
  he: [
    { key: 'phone', title: 'ייעוץ טלפוני ללא עלות', text: 'שיחה עם מומחה להתמכרויות, כדי לשמוע על אפשרויות הגמילה שלכם.' },
    { key: 'meeting', title: 'פגישת ייעוץ ללא עלות', text: 'ייעוץ פנים אל פנים.' },
    { key: 'tour', title: 'סיור מודרך במרכזים', text: 'ביקור במרכזים נבחרים ורלוונטיים, כדי לראות אותם מקרוב.' },
  ],
  en: [
    { key: 'phone', title: 'Free phone consultation', text: 'Talk with an addiction specialist and hear your rehab options.' },
    { key: 'meeting', title: 'Free face-to-face consultation', text: 'Meet in person to talk it through.' },
    { key: 'tour', title: 'Guided tour of selected centers', text: 'See the centers relevant to you in person.' },
  ],
}
