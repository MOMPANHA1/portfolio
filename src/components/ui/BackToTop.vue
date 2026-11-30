<script setup>
import { ArrowUp } from 'lucide-vue-next'
import { useScrolled } from '@/composables/useScrolled'
import { scrollToSection } from '@/utils/scroll'

const visible = useScrolled(600)
</script>

<template>
  <Transition
    enter-active-class="transition duration-300"
    enter-from-class="opacity-0 translate-y-3"
    leave-active-class="transition duration-200"
    leave-to-class="opacity-0 translate-y-3"
  >
    <button
      v-if="visible"
      type="button"
      class="fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-full bg-ink text-bg shadow-lg transition hover:-translate-y-1 hover:bg-accent hover:text-white sm:bottom-8 sm:right-8"
      aria-label="Back to top"
      @click="scrollToSection('home')"
    >
      <ArrowUp :size="18" />
    </button>
  </Transition>
</template>
