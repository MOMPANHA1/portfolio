import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Tracks which page section is currently in view, for nav highlighting.
 * A section counts as active once it crosses a line ~35% from the top of
 * the viewport.
 */
export function useActiveSection(ids) {
  const active = ref(ids[0])
  let observer

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) active.value = entry.target.id
        }
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
  })

  onBeforeUnmount(() => observer?.disconnect())

  return active
}
