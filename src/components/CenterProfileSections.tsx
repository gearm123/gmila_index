import { useEffect, useRef, useState } from 'react'
import SafeImage from './SafeImage.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'
import { referral } from '../lib/referral.ts'
import { isPromoted } from '../lib/promotion.ts'
import type { Center, CenterVideo } from '../types/center.ts'

const text = {
  he: {
    about: 'על המרכז', programs: 'תוכניות', treats: 'תחומי טיפול', funding: 'מימון ותשלום', staff: 'צוות',
    languages: 'שפות', gallery: 'גלריה', videos: 'סרטונים', press: 'בתקשורת', faq: 'שאלות נפוצות',
    official: 'לאתר הרשמי של המרכז', source: 'מידע מהאתר הרשמי של המרכז', updated: 'עודכן', play: 'נגינה',
    close: 'סגירה', previous: 'הקודם', next: 'הבא',
  },
  en: {
    about: 'About the center', programs: 'Programs', treats: 'What is treated', funding: 'Funding and payment', staff: 'Staff',
    languages: 'Languages', gallery: 'Gallery', videos: 'Videos', press: 'In the press', faq: 'Frequently asked questions',
    official: "Visit the center's official site", source: "Information from the center's official site", updated: 'updated', play: 'Play',
    close: 'Close', previous: 'Previous', next: 'Next',
  },
}

function LiteVideo({ video }: { video: CenterVideo }) {
  const { lang } = useLanguage()
  const [playing, setPlaying] = useState(false)
  const title = video.title[lang]
  const id = encodeURIComponent(video.id)
  const src =
    video.provider === 'youtube'
      ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`
      : `https://player.vimeo.com/video/${id}?autoplay=1`
  return (
    <figure className="detail__video">
      {playing ? (
        <iframe src={src} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      ) : (
        <button type="button" className="lite-video" onClick={() => setPlaying(true)} aria-label={`${text[lang].play}: ${title}`}>
          {/* Vimeo has no thumbnail address that works without its API. */}
          {video.provider === 'youtube' ? <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" /> : null}
          <span aria-hidden="true">▶</span>
        </button>
      )}
      <figcaption>{title}</figcaption>
    </figure>
  )
}

function Gallery({ images, name }: { images: string[]; name: string }) {
  const { lang } = useLanguage()
  const s = text[lang]
  const [open, setOpen] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const isOpen = open !== null

  useEffect(() => {
    if (isOpen) dialogRef.current?.showModal()
  }, [isOpen])

  const step = (by: number) => setOpen((at) => (at === null ? at : (at + by + images.length) % images.length))

  return (
    <>
      <h2>{s.gallery}</h2>
      <div className="profile-gallery">
        {images.map((image, index) => (
          <button type="button" className="frame" key={image} onClick={() => setOpen(index)}>
            <SafeImage src={image} alt={`${name} ${index + 1}`} />
          </button>
        ))}
      </div>
      {open !== null ? (
        <dialog ref={dialogRef} className="lightbox profile-lightbox" aria-label={s.gallery} onClose={() => setOpen(null)}>
          <button type="button" className="lightbox__close" onClick={() => setOpen(null)}>
            {s.close}
          </button>
          <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => step(-1)} aria-label={s.previous}>
            ‹
          </button>
          <SafeImage src={images[open]} alt={`${name} ${open + 1}`} />
          <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => step(1)} aria-label={s.next}>
            ›
          </button>
        </dialog>
      ) : null}
    </>
  )
}

/** Full profile of a featured center. Each section renders only when its field has data. */
export default function CenterProfileSections({ center }: { center: Center }) {
  const { lang, t } = useLanguage()
  const s = text[lang]
  const name = center.name[lang]
  return (
    <>
      {center.longDescription?.[lang] ? (
        <>
          <h2>{s.about}</h2>
          <div className="profile-long">{center.longDescription[lang]}</div>
        </>
      ) : null}
      {center.programs?.length ? (
        <>
          <h2>{s.programs}</h2>
          {center.programs.map((program) => (
            <div key={program.name.en}>
              <h3>{program.name[lang]}</h3>
              {program.duration ? <p className="source-note">{program.duration[lang]}</p> : null}
              <p>{program.description[lang]}</p>
            </div>
          ))}
        </>
      ) : null}
      {center.treats?.length ? (
        <>
          <h2>{s.treats}</h2>
          <ul className="tags">
            {center.treats.map((focus) => (
              <li key={focus}>{t.focus[focus]}</li>
            ))}
          </ul>
        </>
      ) : null}
      {center.funding?.[lang] ? (
        <>
          <h2>{s.funding}</h2>
          <p>{center.funding[lang]}</p>
        </>
      ) : null}
      {center.staff?.length ? (
        <>
          <h2>{s.staff}</h2>
          <ul className="branch-list">
            {center.staff.map((person) => (
              <li key={person.name}>
                <h3>{person.name}</h3>
                <p>{person.role[lang]}</p>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      {center.spokenLanguages?.length ? (
        <>
          <h2>{s.languages}</h2>
          <ul className="tags">
            {center.spokenLanguages.map((language) => (
              <li key={language.en}>{language[lang]}</li>
            ))}
          </ul>
        </>
      ) : null}
      {center.galleryApproved === true && center.gallery?.length ? <Gallery images={center.gallery} name={name} /> : null}
      {center.videos?.length ? (
        <>
          <h2>{s.videos}</h2>
          {center.videos.map((video) => (
            <LiteVideo key={`${video.provider}-${video.id}`} video={video} />
          ))}
        </>
      ) : null}
      {center.press?.length ? (
        <>
          <h2>{s.press}</h2>
          <ul className="branch-list">
            {center.press.map((item) => (
              <li key={item.url}>
                <h3>
                  <a href={item.url} target="_blank" rel="noopener">
                    {item.title}
                  </a>
                </h3>
                <p className="source-note">{[item.outlet, item.date].filter(Boolean).join(' · ')}</p>
                <p>{item.summary[lang]}</p>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      {center.faq?.length ? (
        <>
          <h2>{s.faq}</h2>
          <div className="faq">
            {center.faq.map((item) => (
              <details key={item.q.en}>
                <summary>
                  <h3>{item.q[lang]}</h3>
                </summary>
                <p>{item.a[lang]}</p>
              </details>
            ))}
          </div>
        </>
      ) : null}
      {center.officialSite ? (
        <p>
          <a
            className="site-cta"
            target="_blank"
            rel={isPromoted(center) ? 'sponsored noopener' : 'noopener'}
            {...referral('website', center.officialSite, { id: center.id, type: 'center', name })}
          >
            {s.official}
          </a>
        </p>
      ) : null}
      {center.lastVerified ? (
        <p className="source-note">
          {lang === 'he' ? 'מידע עודכן' : 'Information updated'}:{' '}
          {new Date(`${center.lastVerified}T00:00:00Z`).toLocaleDateString(lang === 'he' ? 'he-IL' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })}
        </p>
      ) : null}
      {center.sourceNote ? (
        <p className="source-note">
          <a href={center.sourceNote.url} target="_blank" rel="noopener">
            {s.source}
          </a>
          , {s.updated} {center.sourceNote.updated}
        </p>
      ) : null}
    </>
  )
}
