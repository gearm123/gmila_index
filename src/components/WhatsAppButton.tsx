import type { MouseEvent } from 'react'
import { WHATSAPP_NUMBER } from '../config/whatsapp.ts'
import { useLanguage } from '../context/LanguageContext.tsx'

const text = {
  he: { label: 'שליחת הודעה בוואטסאפ', message: 'שלום, אשמח לשמוע על אפשרויות גמילה', about: 'בנוגע אל' },
  en: { label: 'Message us on WhatsApp', message: "Hi, I'd like to hear about rehab options", about: 'About' },
}

const base = `https://wa.me/${WHATSAPP_NUMBER}`

export default function WhatsAppButton({ inline = false }: { inline?: boolean }) {
  const { lang } = useLanguage()
  const s = text[lang]

  // Built on click so the page URL and the center or therapist name match what is on screen.
  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    const name = document.querySelector('[data-wa-subject]')?.textContent?.trim()
    const lines = [s.message, name ? `${s.about}: ${name}` : '', window.location.href]
    event.currentTarget.href = `${base}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`
    const host = window as Window & { dataLayer?: unknown[] }
    host.dataLayer = host.dataLayer ?? []
    host.dataLayer.push({ event: 'gmila_whatsapp_click', page: window.location.pathname })
  }

  return (
    <a
      className={inline ? 'site-cta' : 'whatsapp-float'}
      href={`${base}?text=${encodeURIComponent(s.message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={s.label}
      title={s.label}
      onClick={onClick}
    >
      {inline ? 'WhatsApp' : <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          d="M3 21l1.6-4.8A9 9 0 1 1 7.8 19.4Z"
        />
        <path
          fill="currentColor"
          d="M9.2 7.6c.3 0 .6 0 .8.5l.8 1.9-.7 1c.8 1.6 2 2.8 3.7 3.600l.9-1 2 .9c0 1.200-.9 2.100-2.100 2.100-3.200 0-7-3.800-7-6.600 0-1.300.8-2.400 1.600-2.400Z"
        />
      </svg>}
    </a>
  )
}
