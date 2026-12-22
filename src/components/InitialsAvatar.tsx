/** Stands in for a portrait: the first letters of the first two words of the name. */
export default function InitialsAvatar({ name }: { name: string }) {
  const letters = name
    .split(/[\s–,-]+/)
    .filter((word) => word && !/^(ד״ר|dr\.?|מרכז|המרכז|לטיפול|center)$/i.test(word))
    .slice(0, 2)
    .map((word) => word[0])
  return (
    <span className="initials-avatar" aria-hidden="true">
      {letters.join(' ')}
    </span>
  )
}
