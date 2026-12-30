import { LEAD_EMAIL } from '../config/lead.ts'

export const LEAD_FORM = 'lead-capture'

export type Lead = {
  service: string
  name: string
  phone: string
  email: string
  who: string
  message: string
  centerName: string
  centerId: string
}

/** Netlify Forms: the matching hidden form in index.html declares the fields. */
export async function sendLead(lead: Lead, botField: string): Promise<boolean> {
  const params = new URLSearchParams({
    'form-name': LEAD_FORM,
    subject: lead.centerName
      ? `REFERRAL – ${lead.centerName} – ${lead.service}`
      : `New lead – ${lead.service} – ${lead.name}`,
    ...lead,
    consent: 'yes',
    pageUrl: window.location.href,
    date: new Date().toLocaleString('en-GB', { timeZone: 'Asia/Jerusalem' }),
    recipientEmail: LEAD_EMAIL,
    'bot-field': botField,
  })
  try {
    const response = await fetch('/he/contact/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    })
    return response.ok && !response.redirected
  } catch {
    return false
  }
}
