<script setup>
import { Award, GraduationCap } from 'lucide-vue-next'
import { education, training } from '@/data/education'
import SectionHeading from '@/components/ui/SectionHeading.vue'
</script>

<template>
  <section id="education" class="section bg-surface/60">
    <div class="container-page">
      <SectionHeading index="05" eyebrow="Education" title="Always learning, on campus and beyond." />

      <div class="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <!-- Degree timeline -->
        <ol class="relative ml-3 space-y-6 self-start border-l-2 border-dashed border-line sm:ml-5">
          <li v-for="ed in education" :key="ed.school" v-reveal class="relative pl-8 sm:pl-12">
            <span
              class="absolute -left-[1.05rem] top-1 grid h-8 w-8 place-items-center rounded-full border-4 border-bg bg-accent text-white"
              aria-hidden="true"
            >
              <GraduationCap :size="14" />
            </span>
            <article class="card card-hover p-6 sm:p-8">
              <span class="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                {{ ed.period }}
              </span>
              <h3 class="mt-4 font-display text-2xl font-bold leading-snug">{{ ed.school }}</h3>
              <p class="mt-2 font-semibold">{{ ed.degree }}</p>
              <p class="mt-1 text-ink-soft">
                Major: <span class="font-semibold text-brown">{{ ed.major }}</span>
              </p>
            </article>
          </li>
        </ol>

        <!-- Additional training -->
        <div v-reveal="'right'">
          <h3 class="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-ink-soft">
            <Award :size="16" class="text-accent" />
            Additional Training
          </h3>
          <ul class="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <li
              v-for="t in training"
              :key="t.name + t.provider"
              class="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition hover:border-accent"
            >
              <span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-bg font-display text-sm font-semibold text-brown transition group-hover:bg-accent group-hover:text-white">
                {{ t.provider.slice(0, 2) }}
              </span>
              <div>
                <p class="font-semibold">{{ t.name }}</p>
                <p class="text-sm text-ink-soft">{{ t.provider }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
