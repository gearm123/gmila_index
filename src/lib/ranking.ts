import { MIN_RATING, MIN_REVIEWS } from '../config/ranking.ts'
import { centers } from '../data/centers.ts'
import type { Center } from '../types/center.ts'

function meanRating(): number {
  const rated = centers.flatMap((center) => (center.googleRating == null ? [] : [center.googleRating]))
  return rated.length ? rated.reduce((total, rating) => total + rating, 0) / rated.length : 0
}

/** Weighted toward the catalog average when a center has few reviews. No rating sorts last. */
function score(center: Center, mean: number): number {
  if (center.googleRating == null) return -1
  const reviews = center.googleReviewCount ?? 0
  return (reviews * center.googleRating + MIN_REVIEWS * mean) / (reviews + MIN_REVIEWS)
}

export function isTopRated(center: Center): boolean {
  return (center.googleRating ?? 0) >= MIN_RATING && (center.googleReviewCount ?? 0) >= MIN_REVIEWS
}

/** Top-rated first, then other featured centers by featuredOrder, then the rest in the order given. */
export function rankCenters(list: Center[]): Center[] {
  const mean = meanRating()
  const byScore = (a: Center, b: Center) => score(b, mean) - score(a, mean)
  const byOrder = (a: Center, b: Center) => (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) - (b.featuredOrder ?? Number.MAX_SAFE_INTEGER)
  return [
    ...list.filter(isTopRated).sort(byScore),
    ...list.filter((center) => !isTopRated(center) && center.featured).sort(byOrder),
    ...list.filter((center) => !isTopRated(center) && !center.featured),
  ]
}
