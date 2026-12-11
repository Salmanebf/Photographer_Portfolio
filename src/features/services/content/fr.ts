import type { Service } from '../types'

/** French formats, same order as the English list (draft translation). Missing fields fall back to English. */
export const services: Partial<Service>[] = [
  {
    title: "L'histoire d'une entreprise",
    description:
      "Un documentaire sur les personnes derrière votre activité — une fondatrice, un savoir-faire, une mission — fait pour être regardé, pas zappé.",
    audience: 'Entreprises, marques et organisations',
    length: '3 à 10 minutes, plus des versions courtes pour les réseaux sociaux',
    includes: ["Recherche et écriture de l'histoire", '1 à 3 jours de tournage', 'Montage, étalonnage et mixage son', 'Le film et trois versions courtes'],
  },
  {
    title: "Portrait d'artiste",
    description: "Le portrait filmé d'une ou d'un artiste et de son œuvre, avec ses propres mots, là où l'œuvre se fait.",
    audience: 'Artistes, galeries et collectionneurs',
    length: '5 à 20 minutes',
    includes: ["Des conversations enregistrées à l'atelier", "L'œuvre filmée en train de se faire", 'Montage, étalonnage et mixage son', 'Une version pour les expositions et une pour en ligne'],
  },
  {
    title: 'Histoire de famille',
    description:
      "Un film privé sur une vie, une maison ou une histoire de famille, pour celles et ceux qui voudront s'en souvenir. Jamais publié, sauf si vous le choisissez.",
    audience: 'Familles et particuliers',
    length: '10 à 30 minutes',
    includes: ['Des entretiens avec la famille', 'Photos anciennes et films de famille intégrés', 'Un lien de projection privé et les fichiers à conserver', 'Montré sur ce site uniquement avec votre accord'],
  },
]
