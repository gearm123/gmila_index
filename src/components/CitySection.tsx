import Link from './LocaleLink.tsx'
import type { CityPart } from '../seo/citySections.ts'

export default function CitySection({ heading, items }: { heading: string; items: CityPart[][] }) {
  return (
    <section>
      <h2>{heading}</h2>
      <ul>
        {items.map((parts, index) => (
          <li key={index}>
            {parts.map((part) =>
              typeof part === 'string' ? (
                part
              ) : (
                <Link key={part[1]} to={part[1]}>
                  {part[0]}
                </Link>
              ),
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
