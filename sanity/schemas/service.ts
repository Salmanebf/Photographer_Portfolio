import { defineField, defineType } from 'sanity'
import { ThListIcon } from '@sanity/icons'
import { requireDefaultLanguage } from './locale'

export const service = defineType({
  name: 'service',
  title: 'Format (what you offer)',
  type: 'document',
  icon: ThListIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'localeString',
      validation: requireDefaultLanguage,
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'localeText',
      validation: requireDefaultLanguage,
    }),
    defineField({
      name: 'formatKey',
      title: 'Contact form choice',
      description: 'Which choice the contact form shows when a visitor clicks "Start with this format"',
      type: 'string',
      options: {
        list: [
          { title: 'A company story', value: 'company' },
          { title: 'An artist portrait', value: 'artist' },
          { title: 'A family story', value: 'family' },
          { title: 'Something else', value: 'other' },
        ],
        layout: 'radio',
      },
      initialValue: 'other',
    }),
    defineField({ name: 'audience', title: 'Who it is for', type: 'localeString' }),
    defineField({ name: 'length', title: 'Typical length', description: 'e.g. "3–10 minutes"', type: 'localeString' }),
    defineField({
      name: 'includes',
      title: 'What the client gets',
      description: 'One line per item',
      type: 'array',
      of: [{ type: 'localeString' }],
    }),
    defineField({
      name: 'priceFrom',
      title: 'Starting price (optional)',
      description: 'Written as you want it shown, e.g. "From €6,000" / "À partir de 6 000 €". Leave empty to show no price.',
      type: 'localeString',
    }),
    defineField({
      name: 'exampleProject',
      title: 'Example film (optional)',
      type: 'reference',
      to: [{ type: 'project' }],
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: 'Display order',
      name: 'displayOrder',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: { select: { title: 'title.en', subtitle: 'description.en' } },
})
