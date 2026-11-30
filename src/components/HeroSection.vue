<script setup>
import { computed } from 'vue'
import { ArrowRight, Download, Mail, MapPin } from 'lucide-vue-next'
import { personal } from '@/data/personal'
import SocialIcon from '@/components/ui/SocialIcon.vue'
import { scrollToSection } from '@/utils/scroll'

const socials = computed(() => personal.socials.filter((s) => s.url))

// Positions for the floating tech badges around the portrait (clockwise from top-left).
// Badges beyond this list are not shown in the hero.
const badgePositions = [
  '-left-3 top-6 sm:-left-10',              // Vue.js
  '-right-3 top-[40%] sm:-right-12',         // React.js
  '-left-3 top-[62%] sm:-left-12',           // Laravel
  '-right-1 bottom-4 sm:right-0',            // MySQL
  'right-2 -top-3 sm:right-4',               // Spring Boot
  'left-[22%] -bottom-4 sm:left-[18%]',      // Tailwind CSS
]
const heroBadges = computed(() =>
  personal.heroBadges.slice(0, badgePositions.length).map((name, i) => ({ name, position: badgePositions[i] })),
)
</script>

<template>
  <section id="home" class="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
    <!-- Soft background shapes -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10">
      <div class="animate-float-slow absolute -top-24 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-bg-alt opacity-80 blur-3xl" />
      <div class="animate-float-slow absolute bottom-[-6rem] left-[-8%] h-80 w-80 rounded-full bg-accent/10 blur-3xl [animation-delay:-4s]" />
      <div
        class="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
    </div>

    <div class="container-page grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
      <!-- Text -->
      <div class="order-2 lg:order-1">
        <div v-reveal class="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-xs font-medium text-ink-soft backdrop-blur">
          <span class="relative flex h-2 w-2">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Open to Junior Web Developer roles
        </div>

        <p v-reveal="{ delay: 60 }" class="text-lg text-ink-soft sm:text-xl">Hello, I'm</p>
        <h1
          v-reveal="{ delay: 120 }"
          class="mt-1 font-display text-[3.25rem] font-medium leading-[0.95] tracking-tight sm:text-7xl lg:text-[5.5rem]"
        >
          {{ personal.name }}<span class="text-accent">.</span>
        </h1>

        <p v-reveal="{ delay: 180 }" class="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-semibold text-brown sm:text-lg">
          <template v-for="(role, i) in personal.roles" :key="role">
            <span v-if="i" class="h-1 w-1 rounded-full bg-ink-soft/50" aria-hidden="true" />
            <span>{{ role }}</span>
          </template>
        </p>

        <p v-reveal="{ delay: 240 }" class="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
          “{{ personal.tagline }}”
        </p>

        <!-- CTAs -->
        <div v-reveal="{ delay: 300 }" class="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            class="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-bg shadow-lg shadow-ink/10 transition hover:bg-accent hover:text-white"
            @click.prevent="scrollToSection('projects')"
          >
            View My Projects
            <ArrowRight :size="16" class="transition group-hover:translate-x-1" />
          </a>
          <a
            :href="personal.cv.url"
            :download="personal.cv.fileName"
            class="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 text-sm font-semibold transition hover:border-ink"
          >
            <Download :size="16" />
            Download CV
          </a>
          <a
            href="#contact"
            class="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-ink underline-offset-4 transition hover:text-accent hover:underline"
            @click.prevent="scrollToSection('contact')"
          >
            <Mail :size="16" />
            Contact Me
          </a>
        </div>

        <!-- Socials + location -->
        <div v-reveal="{ delay: 360 }" class="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line pt-6">
          <div class="flex items-center gap-2">
            <a
              v-for="s in socials"
              :key="s.name"
              :href="s.url"
              target="_blank"
              rel="noopener noreferrer"
              class="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink-soft transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              :aria-label="`${s.name}: ${s.label}`"
            >
              <SocialIcon :name="s.icon" :size="17" />
            </a>
            <a
              :href="`mailto:${personal.email}`"
              class="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink-soft transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              aria-label="Send an email"
            >
              <Mail :size="17" />
            </a>
          </div>
          <span class="inline-flex items-center gap-1.5 text-sm text-ink-soft">
            <MapPin :size="15" />
            {{ personal.location }}
          </span>
        </div>
      </div>

      <!-- Portrait -->
      <div v-reveal="'zoom'" class="order-1 mx-auto w-full max-w-[20rem] sm:max-w-sm lg:order-2">
        <div class="relative aspect-square">
          <!-- Decorative rings -->
          <div class="absolute -inset-5 rounded-full border border-dashed border-ink-soft/30 sm:-inset-7" aria-hidden="true" />
          <!-- Soft, centred glow (even on all sides) -->
          <div class="absolute inset-3 rounded-full bg-accent/25 blur-2xl" aria-hidden="true" />
          <div
            class="relative h-full w-full overflow-hidden rounded-full bg-accent ring-[6px] ring-surface shadow-[0_0_0_1px_var(--line),0_20px_45px_-20px_rgba(30,30,30,0.35)]"
          >
            <img
              :src="personal.image"
              :alt="`Portrait of ${personal.name}`"
              width="640"
              height="640"
              fetchpriority="high"
              class="h-full w-full object-cover object-[center_25%]"
            />
          </div>

          <!-- Tech badges -->
          <ul aria-label="Main technologies" class="pointer-events-none">
            <li
              v-for="(badge, i) in heroBadges"
              :key="badge.name"
              class="animate-float-slow absolute whitespace-nowrap rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold shadow-lg shadow-ink/5"
              :class="badge.position"
              :style="{ animationDelay: `${-i * 1.6}s` }"
            >
              <span class="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" aria-hidden="true" />
              {{ badge.name }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
