// Depends on sanity.js (sanityFetch, formatDate). Site-wide settings are applied by settings.js.

function renderTestimonial(t) {
  return `
    <blockquote class="testimonial">
      <p>&ldquo;${t.quote}&rdquo;</p>
      <footer class="testimonial-footer">
        ${t.imageUrl ? `<img class="testimonial-image" src="${t.imageUrl}?w=192&auto=format" alt="" loading="lazy">` : ''}
        <div class="testimonial-footer-text">
          <strong>${t.organisation}</strong>
          ${t.organisationSubtitle ? `<span>${t.organisationSubtitle}</span>` : ''}
          ${t.authorName ? `<span>${t.authorName}</span>` : ''}
        </div>
      </footer>
    </blockquote>
  `
}

async function loadTestimonials() {
  const grid = document.getElementById('testimonials-grid')
  if (!grid) return

  try {
    const testimonials = await sanityFetch(
      `*[_type == "testimonial" && showOnWebsite == true] | order(order asc, _createdAt asc) {
        _id, quote, organisation, organisationSubtitle, authorName,
        "imageUrl": image.asset->url
      }`
    )

    if (!testimonials || testimonials.length === 0) {
      grid.closest('section').style.display = 'none'
      return
    }

    grid.innerHTML = testimonials.map(renderTestimonial).join('')
  } catch (err) {
    console.error('Failed to load testimonials:', err)
    grid.closest('section').style.display = 'none'
  }
}

function initContactForm() {
  const form = document.getElementById('contact-form')
  if (!form) return

  const submitBtn = document.getElementById('contact-submit')
  const status = document.getElementById('form-status')

  form.addEventListener('submit', async (e) => {
    e.preventDefault()

    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

    const data = new FormData(form)
    const enquiryType = data.get('enquiry-type')

    submitBtn.disabled = true
    submitBtn.textContent = 'Sending…'
    status.textContent = ''
    status.className = 'form-status'

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
        body: JSON.stringify({
          access_key: '48850c94-d52c-41ad-9172-116ebbf7f2d7',
          subject: `HT Direct Enquiry — ${enquiryType}`,
          name: data.get('name'),
          email: data.get('email'),
          phone: data.get('phone') || 'Not provided',
          enquiry_type: enquiryType,
          message: data.get('message'),
        }),
      })

      const result = await res.json()

      if (result.success) {
        status.textContent = 'Message sent — we\'ll be in touch shortly.'
        status.classList.add('form-status--success')
        form.reset()
      } else {
        throw new Error(result.message)
      }
    } catch (err) {
      console.error('Form error:', err)
      status.textContent = 'Something went wrong. Please email us directly at support@htdirect.co.uk'
      status.classList.add('form-status--error')
    } finally {
      submitBtn.disabled = false
      submitBtn.textContent = 'Send Message'
    }
  })
}

document.addEventListener('DOMContentLoaded', () => {
  loadTestimonials()
  initContactForm()
})
