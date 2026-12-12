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

type Page = (typeof pages)[number]

// The page's editable text document
const pageText = (S: StructureBuilder, page: Page, title: string) =>
  S.listItem()
    .title(title)
    .icon(page.icon)
    .id(page.name)
    .child(
      S.document()
        .schemaType(page.name)
        .documentId(page.name)
        .title(page.title ?? page.name),
    )

// A page with only its own text
const simplePage = (S: StructureBuilder, page: Page) =>
  pageText(S, page, page.title ?? page.name)

// A page that also owns a list (e.g. Courses Page -> page text + all courses)
const pageWithList = (S: StructureBuilder, page: Page, listType: string, listTitle: string) =>
  S.listItem()
    .title(page.title ?? page.name)
    .icon(page.icon)
    .id(`${page.name}-group`)
    .child(
      S.list()
        .title(page.title ?? page.name)
        .items([
          pageText(S, page, 'Page text'),
          S.divider(),
          S.documentTypeListItem(listType).title(listTitle),
        ]),
    )

const structure: StructureResolver = (S) =>
  S.list()
    .title('Website Content')
    .items([
      pageWithList(S, homePage, 'testimonial', 'Testimonials'),
      pageWithList(S, coursesPage, 'course', 'All courses'),
      pageWithList(S, eventsPage, 'event', 'All events'),
      simplePage(S, siteSettings),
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
