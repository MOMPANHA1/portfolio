<script setup>
import { ExternalLink } from 'lucide-vue-next'
import SocialIcon from '@/components/ui/SocialIcon.vue'
import ProjectThumbnail from '@/components/ui/ProjectThumbnail.vue'

defineProps({
  project: { type: Object, required: true },
})
</script>

<template>
  <article class="card card-hover group flex h-full flex-col overflow-hidden">
    <div class="relative aspect-[16/10] overflow-hidden border-b border-line">
      <img
        v-if="project.image"
        :src="project.image"
        :alt="`Screenshot of ${project.title}`"
        loading="lazy"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <ProjectThumbnail v-else :category="project.category" :title="project.title" />

      <span class="absolute left-4 top-4 rounded-full bg-surface/90 px-3 py-1 text-xs font-semibold backdrop-blur">
        {{ project.category }}
      </span>
      <span
        v-if="project.placeholder"
        class="absolute right-4 top-4 rounded-full border border-dashed border-ink-soft/50 bg-surface/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-soft"
        title="Placeholder — replace in src/data/projects.js"
      >
        Sample
      </span>
    </div>

    <div class="flex flex-1 flex-col p-6">
      <h3 class="text-lg font-bold tracking-tight">{{ project.title }}</h3>
      <p class="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{{ project.description }}</p>

      <ul class="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
        <li v-for="t in project.tech" :key="t" class="rounded-md bg-bg px-2.5 py-1 text-xs font-medium text-ink-soft">
          {{ t }}
        </li>
      </ul>

      <div class="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <a
          v-if="project.demo"
          :href="project.demo"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-bg transition hover:bg-accent hover:text-white"
        >
          <ExternalLink :size="15" />
          Live Demo
        </a>
        <a
          v-if="project.github"
          :href="project.github"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold transition hover:border-ink"
        >
          <SocialIcon name="github" :size="15" />
          GitHub
        </a>
        <span v-if="!project.demo && !project.github" class="text-xs text-ink-soft">
          Links coming soon
        </span>
      </div>
    </div>
  </article>
</template>
