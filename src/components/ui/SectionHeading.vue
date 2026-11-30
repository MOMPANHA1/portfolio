<script setup>
defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  align: { type: String, default: 'left' }, // 'left' | 'center'
})
</script>

<template>
  <header
    v-reveal
    class="mb-12 max-w-2xl sm:mb-16"
    :class="align === 'center' ? 'mx-auto text-center' : ''"
  >
    <p
      class="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent"
    >
      <span class="h-px w-6 bg-accent" aria-hidden="true" />
      {{ eyebrow }}
    </p>
    <h2 class="font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl md:text-[2.75rem]">
      {{ title }}
    </h2>
    <p v-if="description" class="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
      {{ description }}
    </p>
  </header>
</template>
