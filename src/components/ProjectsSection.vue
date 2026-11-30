<script setup>
import { computed, ref } from 'vue'
import { projectExperience } from '@/data/experience'
import { projectCategories, projects } from '@/data/projects'
import { getIcon } from '@/utils/icons'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ProjectCard from '@/components/ui/ProjectCard.vue'

const filters = ['All', ...projectCategories]
const activeFilter = ref('All')

const visibleProjects = computed(() =>
  activeFilter.value === 'All' ? projects : projects.filter((p) => p.category === activeFilter.value),
)
const countFor = (f) => (f === 'All' ? projects.length : projects.filter((p) => p.category === f).length)
</script>

<template>
  <section id="projects" class="section">
    <div class="container-page">
      <SectionHeading
        index="04" eyebrow="Projects"
        title="Selected work & project experience."
        description="Web applications, admin dashboards and CMS work from my academic, personal and professional projects."
      />

      <!-- Project experience highlights (from CV) -->
      <ul class="mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="(item, i) in projectExperience"
          :key="item.title"
          v-reveal="{ delay: i * 70 }"
          class="rounded-2xl border border-line bg-bg-alt/50 p-5 transition hover:bg-surface sm:last:col-span-2 lg:last:col-span-1"
        >
          <component :is="getIcon(item.icon)" :size="22" class="text-accent" aria-hidden="true" />
          <h3 class="mt-4 font-bold">{{ item.title }}</h3>
          <p class="mt-1.5 text-sm leading-relaxed text-ink-soft">{{ item.text }}</p>
        </li>
      </ul>

      <!-- Filters -->
      <div v-reveal class="mb-8 -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <div role="group" aria-label="Filter projects by category" class="inline-flex gap-2 rounded-full border border-line bg-surface p-1.5">
          <button
            v-for="f in filters"
            :key="f"
            type="button"
            class="whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition"
            :class="activeFilter === f ? 'bg-ink text-bg shadow' : 'text-ink-soft hover:text-ink'"
            :aria-pressed="activeFilter === f"
            @click="activeFilter = f"
          >
            {{ f }}
            <span class="ml-1 text-xs opacity-60">{{ countFor(f) }}</span>
          </button>
        </div>
      </div>

      <!-- Cards -->
      <TransitionGroup
        tag="div"
        class="grid gap-6 sm:grid-cols-2 lg:gap-8"
        enter-active-class="transition duration-400 ease-out"
        enter-from-class="opacity-0 translate-y-4"
        leave-active-class="hidden"
      >
        <ProjectCard v-for="p in visibleProjects" :key="p.title" :project="p" />
      </TransitionGroup>

      <p v-if="!visibleProjects.length" class="rounded-2xl border border-dashed border-line p-10 text-center text-ink-soft">
        No projects in this category yet.
      </p>
    </div>
  </section>
</template>
