import { Cormorant, IBM_Plex_Mono, Inter_Tight } from 'next/font/google'

/**
 * Type system (see .notes/design/redesign-research.md, decision 9):
 * - Cormorant: titles only, at 32 px and up (it gets too thin when smaller)
 * - Inter Tight: all running text and interface
 * - IBM Plex Mono: small labels, credits, timecodes
 * Arabic (not enabled yet) will pair Amiri (titles) and IBM Plex Sans Arabic (text); load them only when Arabic ships.
 */
export const serif = Cormorant({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const sans = Inter_Tight({
  variable: '--font-inter-tight',
  subsets: ['latin'],
  display: 'swap',
})

export const mono = IBM_Plex_Mono({
  variable: '--font-plex-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
})

/** Every font variable, for a layout's <body> className. */
export const fontVariables = `${serif.variable} ${sans.variable} ${mono.variable}`
