import { centers } from '../data/centers.ts'
import { rankCenters } from './ranking.ts'
import type { Center } from '../types/center.ts'

const RETORNO = 'https://retorno.org.il/wp-content/uploads/DSC03178-1024x684.jpeg'

export const HERO_PHOTO = RETORNO

export const TILES = [
  { to: '/rehab/alcohol/', he: 'אלכוהול', en: 'Alcohol', photo: 'https://sanity-il.com/wp-content/uploads/2025/09/WhatsApp-Image-2022-12-19-at-13.53.52-1.jpeg' },
  { to: '/rehab/drugs/', he: 'סמים', en: 'Drugs', photo: 'https://vita-center.org/wp-content/uploads/2026/10/vita-lp-g3-1024x712.jpg' },
  { to: '/rehab/gambling/', he: 'הימורים', en: 'Gambling', photo: 'https://izun.org.il/wp-content/uploads/2025/02/Group-178853.png' },
  { to: '/rehab/dual/', he: 'תחלואה כפולה', en: 'Dual diagnosis', photo: 'https://vila-balance.co.il/wp-content/uploads/2023/10/HP1-1.jpg' },
  { to: '/rehab/youth/', he: 'נוער', en: 'Youth', photo: 'https://malkishua.org.il/wp-content/uploads/2020/08/imgs_0001_2.jpg' },
  { to: '/rehab/family/', he: 'טיפול למשפחה', en: 'Family care', photo: 'https://vita-center.org/wp-content/uploads/2026/10/vita-lp-g7-1024x682.jpg' },
]

/** First images that are photographs of the place, not a logo, banner, or placeholder. */
const PHOTOS = new Set([
  RETORNO,
  'https://malkishua.org.il/wp-content/uploads/2020/08/imgs_0033_36.jpg',
  'https://ilanot.org.il/wp-content/uploads/2022/02/הקהילה_107.jpg',
  'https://vita-center.org/wp-content/uploads/2026/10/vita-lp-g6-1024x691.jpg',
  'https://sanity-il.com/wp-content/uploads/2025/08/0ec93d99d9cf3e08b6fcd9e5d08d720dce7232a2-scaled.jpg',
  'https://ezone-rehab.co.il/wp-content/uploads/2024/03/צילום-פלג-אלקלעי-9679.jpg',
  'https://ezone-rehab.co.il/wp-content/uploads/2026/08/2.jpg',
  'https://ezone-rehab.co.il/wp-content/uploads/2024/03/E-Zun_130324_0030-1.jpg',
])

/** Three centers with real photos, one per photo, none repeating the hero. */
export function homeCenters(): Center[] {
  const seen = new Set([HERO_PHOTO])
  return rankCenters(centers.filter((center) => PHOTOS.has(center.images[0])))
    .filter((center) => !seen.has(center.images[0]) && seen.add(center.images[0]))
    .slice(0, 3)
}
