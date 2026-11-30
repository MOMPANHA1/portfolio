<script setup>
defineProps({
  index: { type: String, default: '' }, // e.g. '01'
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  align: { type: String, default: 'left' }, // 'left' | 'center'
})
</script>

<template>
  <header
    v-reveal
    class="mb-12 max-w-2xl sm:mb-14"
    :class="align === 'center' ? 'mx-auto text-center' : ''"
  >
    <p class="mb-4 flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.14em]" :class="align === 'center' ? 'justify-center' : ''">
      <span v-if="index" class="text-accent">{{ index }}</span>
      <span v-if="index" class="h-px w-8 bg-line" aria-hidden="true" />
      <span class="text-ink-soft">{{ eyebrow }}</span>
    </p>
    <h2 class="font-display text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl md:text-[2.6rem]">
      {{ title }}
    </h2>
    <p v-if="description" class="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
      {{ description }}
    </p>
  </header>
</template>
