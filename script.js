const menuButton = document.querySelector('.menu-toggle')
const navigation = document.querySelector('#site-nav')

function closeMenu() {
  menuButton?.setAttribute('aria-expanded', 'false')
  menuButton?.setAttribute('aria-label', 'Open navigation')
  navigation?.classList.remove('is-open')
}

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true'
  menuButton.setAttribute('aria-expanded', String(!isOpen))
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation')
  navigation?.classList.toggle('is-open', !isOpen)
})

navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu))
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu()
})

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = String(new Date().getFullYear())
})

document.querySelector('#contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault()
  const form = event.currentTarget
  const fields = new FormData(form)
  const name = String(fields.get('name') || '')
  const email = String(fields.get('email') || '')
  const message = String(fields.get('message') || '')
  const subject = encodeURIComponent(`Portfolio message from ${name}`)
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`)
  window.location.href = `mailto:rithvikpr25@gmail.com?subject=${subject}&body=${body}`
})
