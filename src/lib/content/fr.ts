import type { DeepPartial } from '../merge'
import type { SiteSettings } from '@/shared/content/types'

/**
 * French site copy (placeholder text), laid over the English `site.config.ts`.
 * Draft translation — to be reviewed by a native speaker. Missing fields fall back to English.
 */
export const site: DeepPartial<SiteSettings> = {
  brand: { discipline: 'Documentaire' },
  seo: {
    title: 'Alex Rivera — Cinéaste documentariste et conteur visuel',
    description:
      "Cinéma documentaire au service d'histoires qui éclairent la condition humaine. Documentaires sur le patrimoine culturel, l'environnement et l'impact social.",
    keywords: [
      'cinéaste documentariste',
      'réalisation de documentaires',
      'directeur de la photographie',
      'patrimoine culturel',
      'documentaire environnemental',
    ],
  },
  hero: {
    tagline:
      "Raconter des histoires qui éclairent la condition humaine. Documenter les cultures, révéler les vérités, dévoiler l'extraordinaire.",
    headline: 'Des films qui parlent plus fort que les mots',
  },
  about: {
    quote: {
      first:
        "Le documentaire est la forme la plus honnête du cinéma — on n'invente pas la vérité,",
      accent: ' on la dévoile.',
    },
    paragraphs: [
      "Je suis Alex Rivera, cinéaste documentariste, et je consacre mon travail à des histoires qui éclairent la condition humaine et donnent envie de changer les choses.",
      "Mon travail m'emmène aux quatre coins du monde — des banquises de l'Arctique aux villages d'Amazonie, des jardins urbains animés aux ateliers d'artisans silencieux. Je crois que le film documentaire est le médium le plus puissant dont nous disposons pour construire l'empathie et la compréhension entre les cultures.",
      "Chacun de mes documentaires commence par une question, pas par une réponse. J'aborde chaque histoire avec humilité, en laissant les personnes filmées guider le récit. Le résultat est un cinéma authentique, intime et profondément humain.",
    ],
    tools: [
      'Cinéma vérité',
      'Observationnel',
      'Participatif',
      'ARRI Alexa Mini',
      'DaVinci Resolve',
      'DJI Inspire 3',
      'Son immersif',
      'Projets pluriannuels',
    ],
  },
  contact: {
    location: 'Los Angeles, Californie',
    responseTime: 'Sous 24 heures',
    studioHours:
      "Du lundi au vendredi, de 9 h à 18 h (heure du Pacifique). Sur le terrain dans le monde entier — les réponses peuvent prendre plus de temps pendant les tournages.",
  },
  footer: {
    tagline:
      "Des films documentaires pour les entreprises, les artistes et les familles — des histoires racontées avec leurs propres mots.",
  },
  recognitions: [],
  process: [
    {
      title: 'Une première conversation',
      description:
        "Vous me racontez l'histoire, à qui le film s'adresse et pour quand vous en avez besoin. Un appel ou un café — gratuit et sans engagement.",
    },
    {
      title: 'Une proposition écrite',
      description:
        "Sous une semaine : l'approche, le format, un plan de tournage, le calendrier et un prix fixe. Rien ne commence sans votre accord.",
    },
    {
      title: 'Le tournage',
      description:
        "Surtout de l'observation : du temps avec les personnes, dans leurs lieux, à leur rythme. Des entretiens quand ils servent l'histoire.",
    },
    {
      title: 'Le montage et vos retours',
      description:
        "Vous voyez un premier montage, puis une version affinée. Deux séries de modifications sont comprises ; le film est fini avec étalonnage et mixage son.",
    },
    {
      title: 'La livraison',
      description:
        "Le film et ses versions courtes, dans tous les formats nécessaires — et un lien de projection privé si le film n'est pas destiné au public.",
    },
  ],
  faq: [
    {
      question: 'Combien de temps faut-il pour un film ?',
      answer:
        "En général quatre à huit semaines entre la première conversation et la livraison d'un film court ; les portraits plus longs et les films de famille se planifient ensemble.",
    },
    {
      question: 'Vous déplacez-vous ?',
      answer: 'Oui. Les déplacements sont prévus et chiffrés dans la proposition, sans surprise.',
    },
    {
      question: 'À qui appartient le film ?',
      answer:
        "Vous recevez le droit d'utiliser le film comme prévu dans la proposition ; je ne le montre dans mon portfolio que si vous êtes d'accord.",
    },
    {
      question: 'Un film de famille peut-il rester privé ?',
      answer: "Toujours. Les films privés ne sont jamais publiés — vous recevez un lien privé et les fichiers à conserver.",
    },
  ],
}
