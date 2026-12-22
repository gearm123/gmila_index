import { useEffect, useState } from 'react'
import { optimizedImages } from '../lib/optimizedImages.ts'
import { researchImages } from '../lib/researchImages.ts'

import { isPlaceholder } from '../lib/media.ts'

type SafeImageProps = {
  src: string
  alt: string
  priority?: boolean
  /** Center type, shown on the branded design that stands in for a missing photo. */
  label?: string
}

export default function SafeImage({ src, alt, priority = false, label }: SafeImageProps) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [src])

  if (failed || isPlaceholder(src)) {
    return (
      <span className="photo-placeholder" role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>
        <span className="photo-placeholder__brand" dir="ltr">
          Gmi<b>la</b>
        </span>
        {label ? <span>{label}</span> : null}
      </span>
    )
  }

  const optimized = optimizedImages[src] ?? researchImages[src]
  const loading = priority ? 'eager' : 'lazy'
  const fetchPriority = priority ? 'high' : 'low'

  const onError = () => setFailed(true)

  if (optimized) {
    return (
      <picture>
        <source type="image/avif" srcSet={optimized.avif} />
        <source type="image/webp" srcSet={optimized.webp} />
        <img
          src={optimized.webp}
          alt={alt}
          width={optimized.width}
          height={optimized.height}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding="async"
          onError={onError}
        />
      </picture>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      width={1200}
      height={750}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      onError={onError}
    />
  )
}
