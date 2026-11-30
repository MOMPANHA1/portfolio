<script setup>
import { computed } from 'vue'
import { ArrowRight, Download, Mail, MapPin } from 'lucide-vue-next'
import { personal } from '@/data/personal'
import { skillGroups } from '@/data/skills'
import SocialIcon from '@/components/ui/SocialIcon.vue'
import { scrollToSection } from '@/utils/scroll'

const socials = computed(() => personal.socials.filter((s) => s.url))

// Stats from personal.js plus the live count of technologies in skills.js
const techCount = skillGroups.reduce((n, g) => n + g.skills.length, 0)
const stats = [...personal.stats, { value: `${techCount}`, label: 'Technologies & tools' }]

const city = personal.location.split(',')[0]
const stackPreview = personal.heroBadges.slice(0, 3)
</script>

<template>
  <section id="home" class="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
    <!-- Subtle background: faint grid fading out, one soft glow -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10">
      <div
        class="absolute inset-0 opacity-60 [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />
      <div class="absolute -top-40 right-[-10%] h-[30rem] w-[30rem] rounded-full bg-accent/10 blur-3xl" />
    </div>

    <div class="container-page">
      <div class="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <!-- ============ Intro ============ -->
        <div>
          <div
            v-if="personal.openToWork"
            v-reveal
            class="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs text-ink-soft"
          >
            <span class="relative flex h-2 w-2">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for Junior Web Developer roles
          </div>

          <p v-reveal="{ delay: 60 }" class="font-mono text-sm text-accent">Hello, I'm</p>
          <h1
            v-reveal="{ delay: 120 }"
            class="mt-3 text-[2.9rem] font-extrabold leading-[1] tracking-[-0.035em] sm:text-7xl lg:text-[5rem]"
          >
            {{ personal.name }}<span class="text-accent">.</span>
          </h1>

          <p v-reveal="{ delay: 180 }" class="mt-5 text-xl font-semibold tracking-tight sm:text-2xl">
            {{ personal.roles[0] }}&nbsp;<span class="text-ink-soft/70">&amp;</span>&nbsp;<span class="text-accent">{{ personal.roles[1] }}</span>
          </p>

          <p v-reveal="{ delay: 240 }" class="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            {{ personal.tagline }}
          </p>

          <!-- CTAs -->
          <div v-reveal="{ delay: 300 }" class="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" class="btn-primary group" @click.prevent="scrollToSection('projects')">
              View My Projects
              <ArrowRight :size="16" class="transition group-hover:translate-x-1" />
            </a>
            <a :href="personal.cv.url" :download="personal.cv.fileName" class="btn-secondary">
              <Download :size="16" />
              Download CV
            </a>
            <a
              href="#contact"
              class="inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold text-ink-soft transition hover:text-accent"
              @click.prevent="scrollToSection('contact')"
            >
              <Mail :size="16" />
              Contact Me
            </a>
          </div>

          <!-- Tech stack -->
          <div v-reveal="{ delay: 360 }" class="mt-10 flex flex-wrap items-center gap-2">
            <span class="label-mono mr-2">Tech stack</span>
            <span v-for="t in personal.heroBadges" :key="t" class="tag hover:border-accent hover:text-accent">{{ t }}</span>
          </div>
        </div>

        <!-- ============ Portrait + code card ============ -->
        <div v-reveal="'zoom'" class="relative mx-auto w-full max-w-sm lg:max-w-[26rem]">
          <figure class="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-2 shadow-[0_30px_60px_-30px_rgba(30,30,30,0.35)]">
            <img
              :src="personal.image"
              :alt="`Portrait of ${personal.name}`"
              width="880"
              height="1131"
              fetchpriority="high"
              class="aspect-[4/5] w-full rounded-[1.6rem] object-cover object-top"
            />
            <figcaption class="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1.5 text-xs font-semibold backdrop-blur">
              <MapPin :size="13" class="text-accent" />
              {{ city }}
            </figcaption>
          </figure>

          <!-- Code card: who I am, written the way developers read it -->
          <div
            class="relative mx-3 -mt-20 rounded-2xl border border-line bg-surface/95 shadow-xl shadow-ink/10 backdrop-blur sm:mx-6 lg:absolute lg:-bottom-8 lg:-left-20 lg:mx-0 lg:mt-0 lg:w-[22.5rem]"
            aria-label="Profile summary"
          >
            <div class="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
              <span class="h-2.5 w-2.5 rounded-full bg-[#f87171]" />
              <span class="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
              <span class="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
              <span class="ml-2 font-mono text-[11px] text-ink-soft">panha.js</span>
            </div>
            <pre class="overflow-x-auto px-4 py-3.5 font-mono text-[12px] leading-[1.7]"><code><span class="text-accent">const</span> panha = {
  role: <span class="text-emerald-600 dark:text-emerald-400">'{{ personal.title }}'</span>,
  stack: [<template v-for="(s, i) in stackPreview" :key="s"><span class="text-emerald-600 dark:text-emerald-400">'{{ s }}'</span><template v-if="i < stackPreview.length - 1">, </template></template>],
  learning: <span class="text-emerald-600 dark:text-emerald-400">'{{ personal.currentFocus }}'</span>,
  openToWork: <span class="text-accent">{{ personal.openToWork }}</span>,
}</code></pre>
          </div>
        </div>
      </div>

      <!-- ============ At a glance ============ -->
      <div
        v-reveal
        class="mt-20 grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-surface/70 backdrop-blur lg:mt-24 lg:grid-cols-5"
      >
        <div
          v-for="(s, i) in stats"
          :key="s.label"
          class="border-line p-5 sm:p-6"
          :class="[i % 2 === 0 ? 'border-r' : '', i < 2 ? 'border-b lg:border-b-0' : '', 'lg:border-r']"
        >
          <p class="text-3xl font-extrabold tracking-tight">{{ s.value }}</p>
          <p class="mt-1 text-sm text-ink-soft">{{ s.label }}</p>
        </div>
        <div class="col-span-2 flex flex-col justify-center gap-3 border-t border-line p-5 sm:p-6 lg:col-span-1 lg:border-t-0">
          <p class="label-mono">Find me online</p>
          <div class="flex gap-2">
            <a
              v-for="s in socials"
              :key="s.name"
              :href="s.url"
              target="_blank"
              rel="noopener noreferrer"
              class="grid h-10 w-10 place-items-center rounded-xl border border-line bg-bg text-ink-soft transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              :aria-label="`${s.name}: ${s.label}`"
            >
              <SocialIcon :name="s.icon" :size="17" />
            </a>
            <a
              :href="`mailto:${personal.email}`"
              class="grid h-10 w-10 place-items-center rounded-xl border border-line bg-bg text-ink-soft transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              aria-label="Send an email"
            >
              <Mail :size="17" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
