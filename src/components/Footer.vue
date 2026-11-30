<script setup>
import { computed } from 'vue'
import { ArrowUp, Mail } from 'lucide-vue-next'
import { navLinks, personal } from '@/data/personal'
import SocialIcon from '@/components/ui/SocialIcon.vue'
import { scrollToSection } from '@/utils/scroll'

const year = new Date().getFullYear()
const socials = computed(() => personal.socials.filter((s) => s.url))
</script>

<template>
  <footer class="border-t border-line bg-bg-alt/60">
    <div class="container-page py-14">
      <div class="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <a href="#home" class="inline-flex items-center gap-2.5" @click.prevent="scrollToSection('home')">
            <span class="grid h-9 w-9 place-items-center rounded-xl bg-ink font-mono text-xs font-semibold text-bg">MP</span>
            <span class="font-display text-xl font-bold tracking-tight">{{ personal.name }}</span>
          </a>
          <p class="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
            Junior Web Developer and Computer Science student building responsive, user-friendly web applications with Vue.js, React.js, Laravel, Spring Boot and PostgreSQL.
          </p>
        </div>

        <nav aria-label="Footer">
          <p class="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">Quick links</p>
          <ul class="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            <li v-for="link in navLinks" :key="link.id">
              <a :href="`#${link.id}`" class="text-ink-soft transition hover:text-accent" @click.prevent="scrollToSection(link.id)">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <p class="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">Connect</p>
          <a :href="`mailto:${personal.email}`" class="text-sm font-semibold transition hover:text-accent">{{ personal.email }}</a>
          <div class="mt-4 flex gap-2">
            <a
              v-for="s in socials"
              :key="s.name"
              :href="s.url"
              target="_blank"
              rel="noopener noreferrer"
              class="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink-soft transition hover:border-accent hover:text-accent"
              :aria-label="s.name"
            >
              <SocialIcon :name="s.icon" :size="16" />
            </a>
            <a
              :href="`mailto:${personal.email}`"
              class="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink-soft transition hover:border-accent hover:text-accent"
              aria-label="Email"
            >
              <Mail :size="16" />
            </a>
          </div>
        </div>
      </div>

      <div class="mt-12 flex flex-col-reverse items-center justify-between gap-4 border-t border-line pt-6 text-sm text-ink-soft sm:flex-row">
        <p>© {{ year }} {{ personal.name }}. All rights reserved.</p>
        <button
          type="button"
          class="group inline-flex items-center gap-2 font-semibold text-ink transition hover:text-accent"
          @click="scrollToSection('home')"
        >
          Back to top
          <span class="grid h-8 w-8 place-items-center rounded-full border border-line transition group-hover:-translate-y-0.5 group-hover:border-accent">
            <ArrowUp :size="15" />
          </span>
        </button>
      </div>
    </div>
  </footer>
</template>
