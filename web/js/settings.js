// Depends on sanity.js (sanityFetch)
//
// Loads the editable page documents from Sanity once per page and fills in any
// element marked with a data attribute. The text already in the HTML is the
// fallback, so the page still reads correctly if Sanity can't be reached.
//
// Fields are addressed as "<document>.<field>", where <document> is one of:
//   site (Contact & Footer) · home (Home Page) · courses (Courses Page) · events (Events Page)
//
//   data-text="home.heroSubtext"     replace the element's text with that field
//   data-format="lines"              newline-separated value -> lines joined with <br>
//   data-format="inline"             newline-separated value -> joined with ", "
//   data-href="site.emailTraining"   set the element's href from that field
//   data-href-template="mailto:{}?subject=Hi"   {} = value, {tel} = value with spaces stripped
//   data-hide-if-empty               hide the element when the field is empty

const SITE_CONTENT_QUERY = `{
  "site": *[_id == "siteSettings"][0],
  "home": *[_id == "homePage"][0],
  "courses": *[_id == "coursesPage"][0],
  "events": *[_id == "eventsPage"][0]
}`

let siteContentPromise

function getSiteContent() {
  if (!siteContentPromise) {
    siteContentPromise = sanityFetch(SITE_CONTENT_QUERY)
  }
  return siteContentPromise
}

function lookup(content, path) {
  return path.split('.').reduce((obj, key) => obj?.[key], content)
}

function applySiteContent(content) {
  document.querySelectorAll('[data-text]').forEach((el) => {
    const value = lookup(content, el.dataset.text)
    if (!value) return

    if (el.dataset.format === 'lines') {
      el.replaceChildren()
      value.split('\n').forEach((line, i) => {
        if (i > 0) el.append(document.createElement('br'))
        el.append(line.trim())
      })
    } else if (el.dataset.format === 'inline') {
      el.textContent = value.split('\n').map((l) => l.trim()).filter(Boolean).join(', ')
    } else {
      el.textContent = value
    }
  })

  document.querySelectorAll('[data-href]').forEach((el) => {
    const value = lookup(content, el.dataset.href)
    if (!value) {
      if (el.hasAttribute('data-hide-if-empty')) el.style.display = 'none'
      return
    }
    const template = el.dataset.hrefTemplate || '{}'
    el.href = template
      .replace('{tel}', () => value.replace(/[^\d+]/g, ''))
      .replace('{}', () => value)
  })

  const navEvents = document.getElementById('nav-events')
  if (navEvents) navEvents.style.display = content.events?.showEventsPage !== false ? '' : 'none'
}

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const content = await getSiteContent()
    if (content) applySiteContent(content)
  } catch (err) {
    // Non-fatal: the hardcoded text stays, events nav link stays hidden
    console.error('Failed to load site content:', err)
  }
})
