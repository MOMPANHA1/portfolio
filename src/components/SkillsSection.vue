<script setup>
import { languages, skillGroups } from '@/data/skills'
import { getIcon } from '@/utils/icons'
import SectionHeading from '@/components/ui/SectionHeading.vue'
</script>

<template>
  <section id="skills" class="section">
    <div class="container-page">
      <SectionHeading
        eyebrow="Technical Skills"
        title="Tools I use to build for the web."
        description="From pixel-level frontend work to APIs and databases — the technologies I work with day to day."
      />

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        <article
          v-for="(group, i) in skillGroups"
          :key="group.title"
          v-reveal="{ delay: (i % 3) * 80 }"
          class="card card-hover group p-6 sm:p-7"
          :class="i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'"
        >
          <div class="flex items-start gap-4">
            <span
              class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent transition duration-300 group-hover:scale-110 group-hover:rotate-[-4deg]"
            >
              <component :is="getIcon(group.icon)" :size="22" aria-hidden="true" />
            </span>
            <div>
              <h3 class="text-lg font-bold tracking-tight">{{ group.title }}</h3>
              <p class="mt-1 text-sm leading-relaxed text-ink-soft">{{ group.description }}</p>
            </div>
          </div>

          <ul class="mt-6 flex flex-wrap gap-2" :aria-label="`${group.title} skills`">
            <li
              v-for="skill in group.skills"
              :key="skill"
              class="rounded-lg border border-line bg-bg px-3 py-1.5 text-sm font-medium transition hover:border-accent hover:bg-accent-soft hover:text-accent"
            >
              {{ skill }}
            </li>
          </ul>
        </article>
      </div>

      <!-- Languages -->
      <div v-reveal class="mt-10 flex flex-wrap items-center gap-3 text-sm">
        <span class="font-semibold text-ink-soft">Languages:</span>
        <span v-for="lang in languages" :key="lang.name" class="chip text-sm">
          <span class="font-semibold text-ink">{{ lang.name }}</span>
          <span aria-hidden="true">·</span>
          {{ lang.level }}
        </span>
      </div>
    </div>
  </section>
</template>
