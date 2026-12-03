import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import LeadForm from './LeadForm.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'
import { contentPath } from '../lib/locale.ts'

const DELAY_MS = 30_000
const HIDE_MS = 3 * 24 * 60 * 60 * 1000
const START_KEY = 'gmila-lead-start'
const SHOWN_KEY = 'gmila-lead-shown'
const CLOSED_KEY = 'gmila-lead-closed'
const SENT_KEY = 'gmila-lead-sent'

function read(store: 'localStorage' | 'sessionStorage', key: string): string | null {
  try {
    return window[store].getItem(key)
  } catch {
    return null
  }
}

function write(store: 'localStorage' | 'sessionStorage', key: string, value: string) {
  try {
    window[store].setItem(key, value)
  } catch {
    // Storage is blocked; the popup still works.
  }
}

function canShow() {
  return (
    !read('sessionStorage', SHOWN_KEY) &&
    !read('localStorage', SENT_KEY) &&
    Date.now() - Number(read('localStorage', CLOSED_KEY) ?? 0) >= HIDE_MS
  )
}

export default function LeadPopup() {
  const { lang } = useLanguage()
  const { pathname } = useLocation()
  const blocked = /^\/(contact|privacy)(\/|$)/.test(contentPath(pathname))
  const [open, setOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const startRef = useRef(0)
  const shownRef = useRef(false)

  useEffect(() => {
    startRef.current ||= Number(read('sessionStorage', START_KEY)) || Date.now()
    write('sessionStorage', START_KEY, String(startRef.current))
  }, [])

  useEffect(() => {
    if (blocked || open) return undefined
    const show = () => {
      if (shownRef.current || !canShow()) return
      shownRef.current = true
      write('sessionStorage', SHOWN_KEY, '1')
      setOpen(true)
    }
    const onScroll = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight
      if (range > 0 && window.scrollY / range >= 0.5) show()
    }
    const timer = window.setTimeout(show, Math.max(0, startRef.current + DELAY_MS - Date.now()))
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [blocked, open, pathname])

  const visible = open && !blocked

  useEffect(() => {
    if (!visible) return undefined
    const dialog = dialogRef.current
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    dialog?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.body.style.overflow = overflow
      previous?.focus()
    }
  }, [visible])

  if (!visible) return null

  function dismiss() {
    write('localStorage', CLOSED_KEY, String(Date.now()))
    setOpen(false)
  }

  const title = lang === 'he' ? 'צריכים עזרה בבחירה?' : 'Need help choosing?'

  return (
    <dialog
      ref={dialogRef}
      className="lead-popup"
      aria-labelledby="lead-popup-title"
      onCancel={(event) => {
        event.preventDefault()
        dismiss()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss()
      }}
    >
      <div className="lead-popup__body">
        <div className="lead-popup__head">
          <h2 id="lead-popup-title">{title}</h2>
          <button type="button" className="site-cta" onClick={dismiss} aria-label={lang === 'he' ? 'סגירה' : 'Close'}>
            ✕
          </button>
        </div>
        <LeadForm onSent={() => write('localStorage', SENT_KEY, '1')} />
      </div>
    </dialog>
  )
}
