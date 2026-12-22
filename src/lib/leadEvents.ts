export type LeadEvent = 'whatsapp_click' | 'phone_click' | 'lead_submit'

/** Page path and center or therapist name only. Never add anything the visitor typed. */
export function pushLeadEvent(event: LeadEvent, providerName = ''): void {
  const host = window as Window & { dataLayer?: unknown[] }
  host.dataLayer = host.dataLayer ?? []
  host.dataLayer.push({ event, page: window.location.pathname, provider_name: providerName })
}
