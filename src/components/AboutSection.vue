<script setup>
import { about, personal } from '@/data/personal'
import { getIcon } from '@/utils/icons'
import SectionHeading from '@/components/ui/SectionHeading.vue'
</script>

<template>
  <section id="about" class="section bg-surface/60">
    <div class="container-page">
      <SectionHeading index="01" eyebrow="About Me" title="A developer who cares about the details." />

      <div class="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <!-- Story -->
        <div class="space-y-5 text-base leading-relaxed text-ink-soft sm:text-lg">
          <p
            v-for="(p, i) in about.paragraphs"
            :key="i"
            v-reveal="{ delay: i * 70 }"
            :class="i === 0 ? 'text-lg text-ink sm:text-xl' : ''"
          >
            {{ p }}
          </p>

          <ul v-reveal class="flex flex-wrap gap-2 pt-3" aria-label="Highlights">
            <li
              v-for="h in about.highlights"
              :key="h.label"
              class="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 text-sm font-medium text-ink transition hover:border-accent hover:text-accent"
            >
              <component :is="getIcon(h.icon)" :size="16" class="text-accent" aria-hidden="true" />
              {{ h.label }}
            </li>
          </ul>
        </div>

        <!-- Quick facts card -->
        <aside v-reveal="'right'" class="card relative self-start overflow-hidden p-7 sm:p-8">
          <div class="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-accent/10" aria-hidden="true" />
          <p class="font-display text-2xl font-bold">Quick facts</p>
          <dl class="mt-6 divide-y divide-line">
            <div v-for="f in about.facts" :key="f.label" class="flex justify-between gap-6 py-3.5 text-sm">
              <dt class="text-ink-soft">{{ f.label }}</dt>
              <dd class="text-right font-semibold">{{ f.value }}</dd>
            </div>
            <div class="flex justify-between gap-6 py-3.5 text-sm">
              <dt class="text-ink-soft">Email</dt>
              <dd class="text-right font-semibold">
                <a :href="`mailto:${personal.email}`" class="break-all hover:text-accent">{{ personal.email }}</a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  </section>
</template>
