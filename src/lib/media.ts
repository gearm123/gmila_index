export type PlayableVideo = { kind: 'youtube' | 'file'; src: string }

/** A YouTube film or a video file published on the provider's own site. */
export function videoEmbed(url: string): PlayableVideo | null {
  const id = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{6,})/)
  if (id?.[1]) return { kind: 'youtube', src: `https://www.youtube-nocookie.com/embed/${id[1]}` }
  if (/\.(mp4|webm)(?:$|\?)/i.test(url)) return { kind: 'file', src: url }
  return null
}

/** The drawn stand-ins the data uses when a center has no photo. */
export function isPlaceholder(src: string | undefined): boolean {
  return !src || src.startsWith('/images/place-')
}
