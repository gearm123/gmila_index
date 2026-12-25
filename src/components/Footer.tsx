import Link from './LocaleLink.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'
import { articleCopy } from '../seo/articleCopy.ts'
import { guideCopy } from '../seo/guideCopy.ts'
import WhatsAppText from './WhatsAppText.tsx'

const copyrightYear = new Date().getFullYear()

export default function Footer({ compact = false }: { compact?: boolean }) {
  const { lang, t } = useLanguage()

  if (compact) {
    return (
      <footer className="site-footer site-footer--compact">
        <div className="site-footer__inner">
          <p className="site-footer__blurb">{t.footer.blurb}</p>
          <p className="site-footer__blurb"><WhatsAppText /></p>
          <p className="site-footer__emergency">{t.footer.emergency}</p>
          <nav className="site-footer__legal" aria-label={t.footer.legalLabel}>
            <Link to="/about/#method">{lang === 'he' ? 'איך אנחנו בונים את המדריך' : 'How we build the directory'}</Link>
          <Link to="/topics/">{lang === 'he' ? 'כל הנושאים והערים' : 'All topics and cities'}</Link>
            <Link to="/privacy/">{t.footer.privacy}</Link>
            <Link to="/accessibility/">{t.footer.accessibility}</Link>
          </nav>
        </div>
        <p className="site-footer__copy">
          © {copyrightYear} GMILA. {t.footer.rights}
        <br />
        <a href={lang === 'he' ? 'https://ofek-solutions.com/' : 'https://ofek-solutions.com/en/'}>
          {lang === 'he' ? 'בנייה וקידום: אופק פתרונות תוכנה' : 'Built by Ofek Solutions'}
        </a>
        </p>
      </footer>
    )
  }

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <Link to="/" className="brand-title brand-title--small" dir="ltr">
          <span className="brand-title__main">Gmi</span>
          <span className="brand-title__accent">la</span>
        </Link>
        <p className="site-footer__blurb">{t.footer.blurb}</p>
        <p className="site-footer__blurb"><WhatsAppText /></p>
        <nav className="site-footer__links" aria-label={t.nav.aria}>
          <Link to="/centers/">{t.nav.centers}</Link>
          <Link to="/therapists/">{t.nav.therapists}</Link>
          <Link to="/guides/">{guideCopy[lang].nav}</Link>
          <Link to="/articles/">{articleCopy[lang].nav}</Link>
          <Link to="/map/">{t.nav.map}</Link>
          <Link to="/about/">{t.nav.about}</Link>
          <Link to="/data/">{lang === 'he' ? 'נתונים' : 'Data'}</Link>
          <Link to="/contact/">{t.nav.contact}</Link>
          {lang === 'he' ? <Link to="/research/">מחקר אוניברסיטת אריאל</Link> : null}
        </nav>
        <p className="site-footer__emergency">{t.footer.emergency}</p>
        <nav className="site-footer__legal" aria-label={t.footer.legalLabel}>
          <Link to="/about/#method">{lang === 'he' ? 'איך אנחנו בונים את המדריך' : 'How we build the directory'}</Link>
          <Link to="/topics/">{lang === 'he' ? 'כל הנושאים והערים' : 'All topics and cities'}</Link>
            <Link to="/privacy/">{t.footer.privacy}</Link>
          <Link to="/accessibility/">{t.footer.accessibility}</Link>
        </nav>
      </div>
      <p className="site-footer__copy">
        © {copyrightYear} GMILA. {t.footer.rights}
        <br />
        <a href={lang === 'he' ? 'https://ofek-solutions.com/' : 'https://ofek-solutions.com/en/'}>
          {lang === 'he' ? 'בנייה וקידום: אופק פתרונות תוכנה' : 'Built by Ofek Solutions'}
        </a>
      </p>
    </footer>
  )
}
