export type Localized = {
  he: string
  en: string
}

export const CARE_TYPES = ['detox', 'residential', 'day', 'outpatient', 'aftercare'] as const
export type CareType = (typeof CARE_TYPES)[number]

/** How the directory groups a center: length of stay, then day care, then a clinic. */
export const PROGRAM_GROUPS = ['long', 'months', 'day', 'clinic', 'detox'] as const
export type ProgramGroup = (typeof PROGRAM_GROUPS)[number]

export const FOCUS_AREAS = [
  'drugs',
  'alcohol',
  'gambling',
  'dual',
  'youth',
  'women',
  'men',
  'religious',
  'family',
] as const
export type FocusArea = (typeof FOCUS_AREAS)[number]

export const SOCIAL_NETWORKS = ['facebook', 'instagram', 'youtube', 'linkedin'] as const
export type SocialNetwork = (typeof SOCIAL_NETWORKS)[number]

export const AREA_IDS = ['israel'] as const
export type AreaId = (typeof AREA_IDS)[number]

export type SocialLink = {
  network: SocialNetwork
  url: string
}

export type CenterQuote = {
  quote: Localized
  by: Localized
  /** Longer sourced explanation, shown when the line is opened. */
  detail?: Localized
  sourceUrl?: string
}

export type CenterBranch = {
  name: Localized
  detail: Localized
  phone: string
}

export type CenterProgram = { name: Localized; description: Localized; duration?: Localized }
export type CenterStaff = { name: string; nameEn?: string; role: Localized }
export type CenterVideo = { provider: 'youtube' | 'vimeo'; id: string; title: Localized }
export type CenterPress = { title: string; url: string; outlet: string; date?: string; summary: Localized }
export type CenterFaq = { q: Localized; a: Localized }

/** Paid placement. Active while `until` is the build date or later. */
export type Promotion = {
  tier: 'spotlight' | 'boost'
  /** YYYY-MM-DD, inclusive. */
  until: string
  /** City page slugs, e.g. tel-aviv. Empty means the listing's own city. */
  cities?: string[]
  /** Focus or program page slugs, e.g. alcohol or detox. Empty means the listing's own tags. */
  types?: string[]
}

export type Center = {
  promotion?: Promotion
  featured?: boolean
  /** Position among featured centers, lowest first. */
  featuredOrder?: number
  officialSite?: string
  /** Paragraphs are separated by a blank line. */
  longDescription?: Localized
  programs?: CenterProgram[]
  treats?: FocusArea[]
  funding?: Localized
  staff?: CenterStaff[]
  /** Published facts with no field of their own. */
  extraFacts?: { label: Localized; value: Localized }[]
  /** One description per photo, in the order of images. */
  imageAlts?: Localized[]
  spokenLanguages?: Localized[]
  videos?: CenterVideo[]
  press?: CenterPress[]
  faq?: CenterFaq[]
  gallery?: string[]
  /** The gallery is shown only when this is true. */
  galleryApproved?: boolean
  sourceNote?: { url: string; updated: string }
  /** YYYY-MM-DD, set only after the details were verified by phone. */
  lastVerified?: string
  id: string
  slug: string
  /** True until a scraped record replaces this sample. */
  sample: boolean
  /** Missing means Israel. */
  countryId?: string
  /** Missing means the Israel area. */
  areaId?: AreaId
  cityId: string
  name: Localized
  /** Other names people search for. */
  altNames?: string[]
  city: Localized
  region: Localized
  address: Localized
  lat: number
  lng: number
  phone: string
  /** Digits only, country code, no plus. Example: 972501234567 */
  whatsapp: string
  email: string
  website: string
  /** Null when the center site does not publish a Google score. */
  googleRating: number | null
  googleReviewCount: number | null
  images: string[]
  /** A film published on the center's own site. Empty when none was published. */
  video?: string
  care: CareType[]
  focus: FocusArea[]
  languages: Localized
  hours: Localized
  ages: Localized
  supervision: Localized
  summary: Localized
  description: Localized
  /** Published price or copay. Null when the site does not state one. */
  pricing: Localized | null
  social: SocialLink[]
  quotes: CenterQuote[]
  branches: CenterBranch[]
  /** Where the public facts on this card came from. */
  source: Localized
  sourceUrl: string
  publicFunding: boolean
}
