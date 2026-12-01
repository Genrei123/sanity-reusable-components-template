import {defineField, defineType} from 'sanity'
import {CommentIcon} from '@sanity/icons'

export const quoteSection = defineType({
  name: 'quoteSection',
  title: 'Quote',
  type: 'object',
  icon: CommentIcon,
  fields: [
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'attribution', title: 'Attribution', type: 'string'}),
    defineField({
      name: 'context',
      title: 'Context',
      type: 'string',
      description: 'For example, a role or source.',
    }),
  ],
  preview: {
    select: {title: 'quote', subtitle: 'attribution'},
    prepare({title, subtitle}) {
      return {title: title || 'Untitled quote', subtitle: subtitle || 'Quote'}
    },
  },
})
