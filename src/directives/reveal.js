/**
 * v-reveal — lightweight scroll-reveal animation (an AOS alternative).
 *
 *   <div v-reveal>                    fade up
 *   <div v-reveal="'left'">           fade from left  ('right' | 'zoom' also work)
 *   <div v-reveal="{ delay: 150 }">   fade up after 150ms
 *
 * Styles live in assets/styles/main.css ([data-reveal]).
 * Users with "reduce motion" enabled see content immediately.
 */
let observer

function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  )
  return observer
}

export const reveal = {
  mounted(el, binding) {
    const value = binding.value
    const variant = typeof value === 'string' ? value : value?.variant || 'up'
    const delay = typeof value === 'object' && value ? value.delay || 0 : 0

    el.setAttribute('data-reveal', variant)
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)

    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible')
      return
    }
    getObserver().observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
