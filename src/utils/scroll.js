/**
 * Smoothly scroll to a section by id and keep the URL hash in sync
 * without triggering a router navigation.
 */
export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  history.replaceState(history.state, '', id === 'home' ? location.pathname : `#${id}`)
}
