import {defineType, defineField} from 'sanity'
import {StarIcon} from '@sanity/icons/Star'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'organisation',
      title: 'Organisation',
      type: 'string',
      description: 'e.g. "Shay Stadium" or "Woodhouse Grove School"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'organisationSubtitle',
      title: 'Organisation Subtitle',
      type: 'string',
      description: 'Optional — e.g. "Halifax Town FC & Halifax Panthers"',
    }),
    defineField({
      name: 'authorName',
      title: 'Author Name',
      type: 'string',
      description: 'Optional — leave blank if not attributing to a specific person',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      description:
        "Optional. A logo or photo for this client, shown next to their name. Leave empty if you don't have one.",
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description:
        'Controls the order on the website, and in this list. 1 appears first, then 2, and so on. New testimonials start at 99 (last).',
      initialValue: 99,
    }),
    defineField({
      name: 'showOnWebsite',
      title: 'Show on website',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  // The first ordering is the default for the list in Studio: same order as the website
  orderings: [
    {
      title: 'Website order',
      name: 'websiteOrder',
      by: [
        {field: 'order', direction: 'asc'},
        {field: '_createdAt', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'organisation',
      subtitle: 'quote',
      media: 'image',
    },
    prepare({title, subtitle, media}) {
      return {
        title,
        subtitle: subtitle?.slice(0, 80) + (subtitle?.length > 80 ? '…' : ''),
        media,
      }
    },
  },
})
