import type { ConversionListing } from './conversions.ts'
import { isPromotedId } from './promotion.ts'

export type ReferralMethod = 'phone' | 'whatsapp' | 'email' | 'website' | 'maps'

function withUtm(href: string): string {
  if (/[?&]utm_source=/.test(href)) return href
  const [base, ...hash] = href.split('#')
  const join = base.includes('?') ? '&' : '?'
  const tail = hash.length ? `#${hash.join('#')}` : ''
  return `${base}${join}utm_source=gmila-rehab.com&utm_medium=referral${tail}`
}

/** Props for any outbound contact link to a center or therapist. */
export function referral(method: ReferralMethod, href: string, provider: ConversionListing, after?: () => void) {
  function push() {
    const host = window as Window & { dataLayer?: unknown[] }
    host.dataLayer = host.dataLayer ?? []
    host.dataLayer.push({
      event: 'gmila_referral_click',
      method,
      provider_id: provider.id,
      provider_name: provider.name,
      provider_type: provider.type,
      page: window.location.pathname,
      promoted: isPromotedId(provider.id),
    })
    after?.()
  }
  return {
    href: method === 'website' ? withUtm(href) : href,
    onClick: push,
    // Middle click opens the link without a click event.
    onAuxClick: (event: { button: number }) => {
      if (event.button === 1) push()
    },
  }
}
