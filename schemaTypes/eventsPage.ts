import {defineType, defineField} from 'sanity'
import {CalendarIcon} from '@sanity/icons/Calendar'

export const eventsPage = defineType({
  name: 'eventsPage',
  title: 'Events Page',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'showEventsPage',
      title: 'Show the Events page on the website',
      type: 'boolean',
      description:
        'Switch off to hide the Events page and remove it from the menu. Switch on when you have events to show.',
      initialValue: true,
    }),
    defineField({
      name: 'pageHeading',
      title: 'Page heading',
      type: 'string',
      description: 'The large title at the top of the Events page.',
    }),
    defineField({
      name: 'pageIntro',
      title: 'Text under the heading',
      type: 'text',
      rows: 2,
      description:
        'A short sentence under the heading. A "Get in touch." link is added after it automatically. To add or change the events themselves, use "Events" in the menu.',
    }),
  ],
  preview: {prepare: () => ({title: 'Events Page'})},
})
