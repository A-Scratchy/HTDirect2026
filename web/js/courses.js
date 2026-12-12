// Depends on sanity.js (sanityFetch, formatDate) and settings.js (getSiteContent)

const MAX_DATES_SHOWN = 4

// Dates are stored as YYYY-MM-DD, so plain string comparison sorts and filters correctly.
function todayIso() {
  const now = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

// Shows upcoming dates only (past dates are hidden automatically), soonest first.
// Dates are optional: with none, the card simply shows nothing in their place.
function renderCourseDates(availableDates) {
  const today = todayIso()
  const upcoming = (availableDates ?? []).filter((d) => d >= today).sort()

  if (upcoming.length === 0) return ''

  const shown = upcoming.slice(0, MAX_DATES_SHOWN)
  const extra = upcoming.length - shown.length
  const chips = shown.map((d) => `<span class="chip chip-available">${formatDate(d)}</span>`).join('')
  const more = extra > 0 ? `<span class="chip chip-none">+${extra} more</span>` : ''

  return `<div class="course-dates">
    <span class="course-dates-label">Upcoming dates</span>
    <div class="date-chips">${chips}${more}</div>
  </div>`
}

function renderCourseCard(course, trainingEmail) {
  const datesHtml = renderCourseDates(course.availableDates)

  const hasGroupPrice = course.groupPrice && course.groupSize

  const metaChips = [
    course.accreditation ? `<span class="chip chip-green">${course.accreditation}</span>` : '',
    course.duration ? `<span class="chip">${course.duration}</span>` : '',
  ].filter(Boolean).join('')

  const pricingHtml = course.pricePerPerson
    ? `<div class="course-pricing">
        <div><span class="price">£${course.pricePerPerson}</span><span class="price-label"> / person</span></div>
        ${hasGroupPrice ? `<div class="price-group"><span class="price" style="font-size:1rem">£${course.groupPrice}</span><span class="price-label"> / group of ${course.groupSize}</span></div>` : ''}
       </div>`
    : ''

  const enquirySubject = encodeURIComponent(`Course Enquiry: ${course.title}`)

  return `
    <div class="course-card">
      <div class="course-card-body">
        ${metaChips ? `<div class="course-meta">${metaChips}</div>` : ''}
        <h3 class="course-title">${course.title}</h3>
        <p class="course-description">${course.description ?? ''}</p>
        <div class="course-footer">
          ${pricingHtml}
          ${datesHtml}
        </div>
        <a href="mailto:${trainingEmail}?subject=${enquirySubject}" class="btn btn-outline">Enquire</a>
      </div>
    </div>
  `
}

async function loadCourses() {
  const grid = document.getElementById('course-grid')
  if (!grid) return

  let trainingEmail = 'training@htdirect.co.uk'
  try {
    const content = await getSiteContent()
    trainingEmail = content?.site?.emailTraining || trainingEmail
  } catch (err) {
    // Keep the default email if settings can't load
  }

  const query = `*[_type == "course" && status != "hidden"] | order(_createdAt asc) {
    _id, title, duration, accreditation, description,
    pricePerPerson, groupPrice, groupSize, availableDates
  }`

  try {
    const courses = await sanityFetch(query)
    if (!courses || courses.length === 0) {
      grid.innerHTML = `<p class="empty-state">Courses coming soon. <a href="mailto:${trainingEmail}">Get in touch</a> to find out what's available.</p>`
      return
    }
    grid.innerHTML = courses.map((course) => renderCourseCard(course, trainingEmail)).join('')
  } catch (err) {
    console.error('Failed to load courses:', err)
    grid.innerHTML = `<p class="empty-state">Unable to load courses right now. Please <a href="mailto:${trainingEmail}">contact us directly</a>.</p>`
  }
}

document.addEventListener('DOMContentLoaded', loadCourses)
