import {defineType, defineField} from 'sanity'
import {HomeIcon} from '@sanity/icons/Home'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  icon: HomeIcon,
  fieldsets: [
    {name: 'hero', title: 'Top of the page', options: {collapsible: true, collapsed: false}},
    {name: 'about', title: 'Why Choose HT Direct?', options: {collapsible: true, collapsed: false}},
    {name: 'contact', title: 'Get in Touch', options: {collapsible: true, collapsed: false}},
  ],
  fields: [
    defineField({
      name: 'heroHeadline',
      title: 'Big headline',
      type: 'string',
      fieldset: 'hero',
      description: 'The large title at the very top of the homepage.',
      validation: (rule) => rule.max(100).warning('Short headlines look best (under 100 characters).'),
    }),
    defineField({
      name: 'heroSubtext',
      title: 'Text under the headline',
      type: 'text',
      rows: 3,
      fieldset: 'hero',
      description: 'One or two sentences shown directly under the big headline.',
    }),
    defineField({
      name: 'aboutText',
      title: 'Introduction text',
      type: 'text',
      rows: 5,
      fieldset: 'about',
      description: 'The paragraph under the "Why Choose HT Direct?" heading.',
    }),
    defineField({
      name: 'contactIntro',
      title: 'Text above the contact form',
      type: 'text',
      rows: 2,
      fieldset: 'contact',
      description: 'A sentence or two shown above the "Send Message" form.',
    }),
  ],
  preview: {prepare: () => ({title: 'Home Page'})},
})
