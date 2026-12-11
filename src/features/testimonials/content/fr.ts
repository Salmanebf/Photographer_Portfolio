import type { Testimonial } from '../types'

/** French testimonial translations, keyed by id. Empty, like the English list (testimonials must be real). */
export const testimonials: Record<string, Partial<Pick<Testimonial, 'role' | 'content'>>> = {}
