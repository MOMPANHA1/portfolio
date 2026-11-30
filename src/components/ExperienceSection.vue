<script setup>
import { Briefcase, CalendarDays, CheckCircle2, MapPin } from 'lucide-vue-next'
import { experience } from '@/data/experience'
import SectionHeading from '@/components/ui/SectionHeading.vue'
</script>

<template>
  <section id="experience" class="section bg-surface/60">
    <div class="container-page">
      <SectionHeading
        index="03" eyebrow="Work Experience"
        title="Where I've put my skills to work."
      />

      <ol class="relative ml-3 border-l-2 border-dashed border-line sm:ml-5">
        <li v-for="(job, i) in experience" :key="job.company + job.role" v-reveal="{ delay: i * 80 }" class="relative pb-4 pl-8 last:pb-0 sm:pl-12">
          <!-- Timeline node -->
          <span
            class="absolute -left-[1.05rem] top-1 grid h-8 w-8 place-items-center rounded-full border-4 border-bg bg-ink text-bg"
            aria-hidden="true"
          >
            <Briefcase :size="13" />
          </span>

          <article class="card card-hover p-6 sm:p-8">
            <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 class="font-display text-2xl font-bold">{{ job.role }}</h3>
                <p class="mt-1 text-base font-semibold text-accent">{{ job.company }}</p>
              </div>
              <div class="flex flex-col gap-1.5 text-sm text-ink-soft sm:items-end">
                <span class="inline-flex items-center gap-1.5 rounded-full bg-bg px-3 py-1 font-medium text-ink">
                  <CalendarDays :size="14" />
                  {{ job.start }} – {{ job.end }}
                </span>
                <span v-if="job.location" class="inline-flex items-center gap-1.5">
                  <MapPin :size="14" />
                  {{ job.location }}
                </span>
              </div>
            </div>

            <ul class="mt-6 grid gap-3">
              <li v-for="item in job.responsibilities" :key="item" class="flex gap-3 text-ink-soft">
                <CheckCircle2 :size="18" class="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                <span class="leading-relaxed">{{ item }}</span>
              </li>
            </ul>

            <ul v-if="job.stack?.length" class="mt-6 flex flex-wrap gap-2 border-t border-line pt-5" aria-label="Technologies used">
              <li v-for="t in job.stack" :key="t" class="tag">{{ t }}</li>
            </ul>
          </article>
        </li>
      </ol>
    </div>
  </section>
</template>
