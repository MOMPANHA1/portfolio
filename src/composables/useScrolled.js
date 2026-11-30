import { onBeforeUnmount, onMounted, ref } from 'vue'

/** True once the page has been scrolled past `offset` pixels. */
export function useScrolled(offset = 10) {
  const scrolled = ref(false)
  const update = () => {
    scrolled.value = window.scrollY > offset
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', update, { passive: true })
  })
  onBeforeUnmount(() => window.removeEventListener('scroll', update))

  return scrolled
}
