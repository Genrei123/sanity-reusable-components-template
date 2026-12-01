import {defineField, defineType} from 'sanity'
import {DocumentIcon} from '@sanity/icons'
import {PageBuilderInput} from '../objects/PageBuilderInput'

/**
 * Page schema.  Define and edit the fields for the 'page' content type.
 * Learn more: https://www.sanity.io/docs/studio/schema-types
 */

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'slug',
      title: 'Slug',
      description: 'Use home for the home page; other slugs become their page URL.',
      type: 'slug',
      validation: (Rule) => Rule.required(),
      options: {
        source: 'name',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'string',
    }),
    defineField({
      name: 'pageBuilder',
      title: 'Page builder',
      type: 'array',
      description: 'Build this page from reusable components. Each item has its own content.',
      of: [
        {type: 'callToAction'},
        {type: 'infoSection'},
        {type: 'quoteSection'},
        {type: 'servicesGrid'},
      ],
      components: {input: PageBuilderInput},
      options: {
        insertMenu: {
          // Show all registered component types by name.
          views: [{name: 'list'}],
        },
      },
    }),
  ],
})
