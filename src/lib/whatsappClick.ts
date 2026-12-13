export function trackWhatsAppClick(): void {
  const host = window as Window & { dataLayer?: unknown[] }
  host.dataLayer = host.dataLayer ?? []
  host.dataLayer.push({ event: 'whatsapp_click', page: window.location.pathname })
}
