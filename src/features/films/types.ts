export type PreviewShape = 'landscape' | 'portrait' | 'square'

/** For a commissioned film: what the client asked for, how it was approached, what came of it. Empty parts are not shown. */
export interface CommissionStory {
  client?: string
  brief: string
  approach: string
  result: string
}

export interface DocumentaryProject {
  id: string
  slug: string
  title: string
  subtitle: string
  /** Stable key (e.g. `cultural-heritage`); the visible label comes from messages `categories.<key>` */
  category: string
  image: string
  year: string
  duration: string
  location: string
  shortDescription: string
  fullDescription: string
  /** Real festival selections and awards only (shown as "Selections"; hidden when empty) */
  awards: string[]
  /** The first credit is the filmmaker's own role (shown in the film's credit line) */
  credits: { role: string; name: string }[]
  gallery: string[]
  tags: string[]
  /** Optional trailer / video: `bunny:<id>`, YouTube/Vimeo URL, or MP4 URL */
  video?: string
  /** Optional short silent loop for cards/previews: `bunny:<id>` or MP4 URL */
  preview?: string
  /** Shape of the preview clip, so its card is the right shape before the clip has loaded. Unset = detected from the clip. */
  previewShape?: PreviewShape
  /** Optional flag for hero/featured display */
  featured?: boolean
  /** Only for commissioned films */
  commission?: CommissionStory
}

/** The translatable fields of a film (everything else is shared by all languages). */
export type ProjectTranslation = Partial<
  Pick<
    DocumentaryProject,
    | 'title'
    | 'subtitle'
    | 'location'
    | 'duration'
    | 'shortDescription'
    | 'fullDescription'
    | 'awards'
    | 'credits'
    | 'tags'
    | 'commission'
  >
>
