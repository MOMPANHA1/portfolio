<script setup>
import { ref, watch } from 'vue'
import { Download, Menu, Moon, Sun, X } from 'lucide-vue-next'
import { navLinks, personal } from '@/data/personal'
import { useActiveSection } from '@/composables/useActiveSection'
import { useScrolled } from '@/composables/useScrolled'
import { useTheme } from '@/composables/useTheme'
import { scrollToSection } from '@/utils/scroll'

const active = useActiveSection(navLinks.map((l) => l.id))
const scrolled = useScrolled(12)
const { isDark, toggleTheme } = useTheme()
const menuOpen = ref(false)

function go(id) {
  menuOpen.value = false
  scrollToSection(id)
}

// Lock page scroll while the mobile menu is open
watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

function onKeydown(e) {
  if (e.key === 'Escape') menuOpen.value = false
}
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-300"
    :class="
      scrolled || menuOpen
        ? 'border-b border-line bg-bg/85 backdrop-blur-xl'
        : 'border-b border-transparent bg-transparent'
    "
    @keydown="onKeydown"
  >
    <nav class="container-page flex h-16 items-center justify-between sm:h-[4.5rem]" aria-label="Main">
      <!-- Logo -->
      <a
        href="#home"
        class="group flex items-center gap-2.5"
        aria-label="Mom Panha — back to top"
        @click.prevent="go('home')"
      >
        <span
          class="grid h-9 w-9 place-items-center rounded-xl bg-ink font-display text-sm font-semibold text-bg transition group-hover:rotate-[-6deg] group-hover:bg-accent group-hover:text-white"
        >
          MP
        </span>
        <span class="font-display text-lg font-medium tracking-tight">
          Mom<span class="text-accent">.</span>Panha
        </span>
      </a>

      <!-- Desktop links -->
      <ul class="hidden items-center gap-1 lg:flex">
        <li v-for="link in navLinks" :key="link.id">
          <a
            :href="`#${link.id}`"
            class="relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors"
            :class="active === link.id ? 'text-ink' : 'text-ink-soft hover:text-ink'"
            :aria-current="active === link.id ? 'location' : undefined"
            @click.prevent="go(link.id)"
          >
            {{ link.label }}
            <span
              class="absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-accent transition-transform duration-300"
              :class="active === link.id ? 'scale-x-100' : 'scale-x-0'"
              aria-hidden="true"
            />
          </a>
        </li>
      </ul>

      <!-- Actions -->
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-accent hover:text-accent"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="toggleTheme"
        >
          <Transition mode="out-in" enter-active-class="transition duration-200" enter-from-class="opacity-0 rotate-90" leave-active-class="transition duration-150" leave-to-class="opacity-0 -rotate-90">
            <Sun v-if="isDark" key="sun" :size="18" />
            <Moon v-else key="moon" :size="18" />
          </Transition>
        </button>

        <a
          :href="personal.cv.url"
          :download="personal.cv.fileName"
          class="hidden items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-bg transition hover:bg-accent hover:text-white sm:inline-flex"
        >
          <Download :size="16" />
          Download CV
        </a>

        <button
          type="button"
          class="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface lg:hidden"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" :size="20" />
          <Menu v-else :size="20" />
        </button>
      </div>
    </nav>

    <!-- Mobile menu -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-200 ease-in"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="menuOpen"
        id="mobile-menu"
        class="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg lg:hidden"
      >
        <ul class="container-page flex flex-col gap-1 py-6">
          <li v-for="(link, i) in navLinks" :key="link.id">
            <a
              :href="`#${link.id}`"
              class="flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium transition"
              :class="active === link.id ? 'bg-surface text-ink' : 'text-ink-soft hover:bg-surface hover:text-ink'"
              :style="{ transitionDelay: `${i * 20}ms` }"
              @click.prevent="go(link.id)"
            >
              {{ link.label }}
              <span v-if="active === link.id" class="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            </a>
          </li>
          <li class="mt-4 px-1">
            <a
              :href="personal.cv.url"
              :download="personal.cv.fileName"
              class="flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 font-semibold text-bg"
            >
              <Download :size="18" />
              Download CV
            </a>
          </li>
        </ul>
      </div>
    </Transition>
  </header>
</template>
