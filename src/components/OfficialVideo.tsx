import { videoEmbed } from '../lib/media.ts'

type OfficialVideoProps = {
  url: string
  caption: string
}

export default function OfficialVideo({ url, caption }: OfficialVideoProps) {
  const media = videoEmbed(url)
  if (!media) return null
  return (
    <figure className="detail__video">
      {media.kind === 'youtube' ? (
        <iframe
          src={media.src}
          title={caption}
          allow="accelerometer; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <video src={media.src} controls preload="metadata" />
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
