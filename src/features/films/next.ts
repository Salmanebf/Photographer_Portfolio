/** The film after `slug` in the list (wrapping to the first), or null when there is no other film. */
export function nextProject<T extends { slug: string }>(list: readonly T[], slug: string): T | null {
  const i = list.findIndex((p) => p.slug === slug)
  if (i === -1 || list.length < 2) return null
  return list[(i + 1) % list.length]
}
