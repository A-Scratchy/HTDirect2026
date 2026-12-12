import {defineType, defineField} from 'sanity'
import {BookIcon} from '@sanity/icons/Book'

export const coursesPage = defineType({
  name: 'coursesPage',
  title: 'Courses Page',
  type: 'document',
  icon: BookIcon,
  fields: [
    defineField({
      name: 'pageHeading',
      title: 'Page heading',
      type: 'string',
      description: 'The large title at the top of the Courses page.',
    }),
    defineField({
      name: 'pageIntro',
      title: 'Text under the heading',
      type: 'text',
      rows: 2,
      description:
        'A short sentence under the heading. A "Get in touch to book." link is added after it automatically. To add or change the courses themselves, use "Courses" in the menu.',
    }),
  ],
  preview: {prepare: () => ({title: 'Courses Page'})},
})
