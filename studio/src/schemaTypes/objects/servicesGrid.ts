import {defineField, defineType} from 'sanity'
import {ThLargeIcon} from '@sanity/icons'

export const servicesGrid = defineType({
  name: 'servicesGrid',
  title: 'Services grid',
  type: 'object',
  icon: ThLargeIcon,
  fields: [
    defineField({name: 'heading', title: 'Section heading', type: 'string'}),
    defineField({name: 'description', title: 'Section description', type: 'text', rows: 2}),
    defineField({
      name: 'services',
      title: 'Services',
      description: 'Add up to three services. Each card can be edited and reordered independently.',
      type: 'array',
      validation: (rule) => rule.max(3),
      of: [
        {
          type: 'object',
          name: 'service',
          title: 'Service',
          fields: [
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: {hotspot: true},
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Image description',
                  type: 'string',
                  description: 'Describe the image for people using assistive technology.',
                  validation: (rule) => rule.required(),
                }),
              ],
            }),
            defineField({
              name: 'heading',
              title: 'Heading',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({name: 'subheading', title: 'Subheading', type: 'text', rows: 3}),
            defineField({
              name: 'price',
              title: 'Price',
              type: 'string',
              description: 'For example, $120 or From $120.',
            }),
          ],
          preview: {
            select: {title: 'heading', subtitle: 'price', media: 'image'},
            prepare({title, subtitle, media}) {
              return {title: title || 'Untitled service', subtitle, media}
            },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare({title}) {
      return {title: title || 'Services grid', subtitle: 'Services grid'}
    },
  },
})
