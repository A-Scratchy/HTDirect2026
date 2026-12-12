import {course} from './course'
import {coursesPage} from './coursesPage'
import {event} from './event'
import {eventsPage} from './eventsPage'
import {homePage} from './homePage'
import {siteSettings} from './siteSettings'
import {testimonial} from './testimonial'

export const schemaTypes = [
  // Pages (one document each)
  homePage,
  coursesPage,
  eventsPage,
  siteSettings,
  // Lists
  course,
  event,
  testimonial,
]
