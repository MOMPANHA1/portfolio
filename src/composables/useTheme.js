import { ref, watch } from 'vue'

const STORAGE_KEY = 'theme'

// Module-level state so every component shares one theme.
// index.html already applied the class before paint; read it back here.
const isDark = ref(typeof document !== 'undefined' && document.documentElement.classList.contains('dark'))

watch(isDark, (dark) => {
  document.documentElement.classList.toggle('dark', dark)
  try {
    localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
  } catch (_) {
    /* storage unavailable (private mode) — theme still works for this visit */
  }
})

export function useTheme() {
  const toggleTheme = () => {
    isDark.value = !isDark.value
  }
  return { isDark, toggleTheme }
}
