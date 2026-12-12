import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import type {StructureBuilder, StructureResolver} from 'sanity/structure'
import {schemaTypes} from './schemaTypes'
import {homePage} from './schemaTypes/homePage'
import {coursesPage} from './schemaTypes/coursesPage'
import {eventsPage} from './schemaTypes/eventsPage'
import {siteSettings} from './schemaTypes/siteSettings'

// One-off documents: exactly one exists, they can't be created, copied or deleted.
const pages = [homePage, coursesPage, eventsPage, siteSettings]
const SINGLETONS: string[] = pages.map((page) => page.name)

const pageItem = (S: StructureBuilder, page: (typeof pages)[number]) =>
  S.listItem()
    .title(page.title ?? page.name)
    .icon(page.icon)
    .id(page.name)
    .child(
      S.document()
        .schemaType(page.name)
        .documentId(page.name)
        .title(page.title ?? page.name),
    )

const structure: StructureResolver = (S) =>
  S.list()
    .title('Website Content')
    .items([
      S.divider().title('Edit the text on each page'),
      ...pages.map((page) => pageItem(S, page)),
      S.divider().title('Add, edit or remove'),
      S.documentTypeListItem('course').title('Courses'),
      S.documentTypeListItem('event').title('Events'),
      S.documentTypeListItem('testimonial').title('Testimonials'),
    ])

export default defineConfig({
  name: 'default',
  title: 'HT Direct',

  projectId: 'zap5gndn',
  dataset: 'production',

  plugins: [structureTool({structure}), visionTool()],

  schema: {
    types: schemaTypes,
  },

  document: {
    // Hide the page documents from the "Create new" menu
    newDocumentOptions: (prev, {creationContext}) =>
      creationContext.type === 'global'
        ? prev.filter((option) => !SINGLETONS.includes(option.templateId))
        : prev,
    // No delete / duplicate / unpublish on the page documents
    actions: (prev, {schemaType}) =>
      SINGLETONS.includes(schemaType)
        ? prev.filter(({action}) => action && !['unpublish', 'delete', 'duplicate'].includes(action))
        : prev,
  },
})
