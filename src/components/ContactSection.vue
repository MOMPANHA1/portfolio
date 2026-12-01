<script setup>
import { computed, reactive, ref } from 'vue'
import { AlertCircle, CheckCircle2, Info, Loader2, Mail, MapPin, Phone, Send } from 'lucide-vue-next'
import { personal } from '@/data/personal'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import SocialIcon from '@/components/ui/SocialIcon.vue'

/* ---------------- EmailJS configuration ----------------
   Set these in a .env file (see .env.example and README).
   If any value is missing, the form will NOT pretend to send:
   it explains that and offers a pre-filled email instead. */
const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}
const emailConfigured = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey)

const contactItems = [
  { label: 'Email', value: personal.email, href: `mailto:${personal.email}`, icon: Mail },
  { label: 'Phone', value: personal.phone, href: personal.phoneHref, icon: Phone },
  { label: 'Location', value: personal.location, href: null, icon: MapPin },
]
// Social accounts shown as contact cards (in this order), if they have a URL
const messaging = ['telegram', 'facebook']
  .map((icon) => personal.socials.find((s) => s.icon === icon && s.url))
  .filter(Boolean)

/* ---------------- Form state & validation ---------------- */
const form = reactive({ name: '', email: '', subject: '', message: '', website: '' }) // website = honeypot
const errors = reactive({})
const touched = reactive({})
const status = ref('idle') // idle | sending | success | error | not-configured
const statusMessage = ref('')

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateField(field) {
  const v = form[field].trim()
  let msg = ''
  if (field === 'name') {
    if (!v) msg = 'Please enter your full name.'
    else if (v.length < 2) msg = 'Name looks too short.'
  }
  if (field === 'email') {
    if (!v) msg = 'Please enter your email address.'
    else if (!EMAIL_RE.test(v)) msg = 'Please enter a valid email address.'
  }
  if (field === 'subject') {
    if (!v) msg = 'Please add a subject.'
  }
  if (field === 'message') {
    if (!v) msg = 'Please write a message.'
    else if (v.length < 10) msg = 'Message should be at least 10 characters.'
  }
  errors[field] = msg
  return !msg
}

const fields = ['name', 'email', 'subject', 'message']
const onBlur = (f) => {
  touched[f] = true
  validateField(f)
}
const onInput = (f) => {
  if (touched[f]) validateField(f)
}

const mailtoHref = computed(() => {
  const subject = encodeURIComponent(form.subject || 'Hello from your portfolio')
  const body = encodeURIComponent(
    `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`.trim(),
  )
  return `mailto:${personal.email}?subject=${subject}&body=${body}`
})

async function onSubmit() {
  fields.forEach((f) => (touched[f] = true))
  const valid = fields.map(validateField).every(Boolean)
  if (!valid) {
    const first = fields.find((f) => errors[f])
    document.getElementById(`contact-${first}`)?.focus()
    return
  }
  if (form.website) return // bot filled the hidden honeypot field

  if (!emailConfigured) {
    status.value = 'not-configured'
    statusMessage.value =
      'Online sending isn’t set up on this site yet, so your message was not sent. Please use the button below to send it from your email app instead.'
    return
  }

  status.value = 'sending'
  try {
    // Loaded on demand so the EmailJS SDK isn't in the initial bundle
    const { default: emailjs } = await import('@emailjs/browser')
    await emailjs.send(
      EMAILJS.serviceId,
      EMAILJS.templateId,
      {
        from_name: form.name.trim(),
        from_email: form.email.trim(),
        reply_to: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      },
      { publicKey: EMAILJS.publicKey },
    )
    status.value = 'success'
    statusMessage.value = `Thanks, ${form.name.trim().split(' ')[0]}! Your message has been sent — I'll get back to you soon.`
    Object.assign(form, { name: '', email: '', subject: '', message: '' })
    fields.forEach((f) => {
      touched[f] = false
      errors[f] = ''
    })
  } catch (err) {
    console.error('EmailJS error:', err)
    status.value = 'error'
    statusMessage.value = 'Sorry, something went wrong and your message was not sent. Please try again, or email me directly.'
  }
}

const inputClass = (f) => ['field', errors[f] ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : '']
</script>

<template>
  <section id="contact" class="section">
    <div class="container-page">
      <SectionHeading
        index="06" eyebrow="Contact"
        title="Let's Work Together"
        description="I'm open to Junior Web Developer opportunities, collaborations, and exciting projects. Feel free to contact me."
      />

      <div class="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <!-- Contact details -->
        <div v-reveal="'left'" class="flex flex-col gap-4">
          <component
            :is="item.href ? 'a' : 'div'"
            v-for="item in contactItems"
            :key="item.label"
            :href="item.href || undefined"
            class="card group flex items-center gap-4 p-5"
            :class="item.href ? 'card-hover' : ''"
          >
            <span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent transition group-hover:bg-accent group-hover:text-white">
              <component :is="item.icon" :size="20" aria-hidden="true" />
            </span>
            <div class="min-w-0">
              <p class="text-xs font-semibold uppercase tracking-wider text-ink-soft">{{ item.label }}</p>
              <p class="truncate font-semibold">{{ item.value }}</p>
            </div>
          </component>

          <a
            v-for="m in messaging"
            :key="m.name"
            :href="m.url"
            target="_blank"
            rel="noopener noreferrer"
            class="card card-hover group flex items-center gap-4 p-5"
          >
            <span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent transition group-hover:bg-accent group-hover:text-white">
              <SocialIcon :name="m.icon" :size="20" />
            </span>
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-ink-soft">{{ m.name }}</p>
              <p class="font-semibold">{{ m.label }}</p>
            </div>
          </a>

          <div class="mt-2 rounded-2xl bg-ink p-6 text-bg">
            <p class="font-display text-xl">Prefer a quick chat?</p>
            <p class="mt-2 text-sm opacity-75">You can also call or message me directly.</p>
            <a :href="personal.phoneHref" class="mt-4 inline-flex items-center gap-2 rounded-full bg-bg px-4 py-2 text-sm font-semibold text-ink transition hover:bg-accent hover:text-white">
              <Phone :size="15" /> Call {{ personal.phone }}
            </a>
          </div>
        </div>

        <!-- Form -->
        <form v-reveal="'right'" class="card p-6 sm:p-8" novalidate @submit.prevent="onSubmit">
          <div class="grid gap-5 sm:grid-cols-2">
            <div>
              <label for="contact-name" class="mb-1.5 block text-sm font-semibold">Full Name <span class="text-red-500" aria-hidden="true">*</span></label>
              <input
                id="contact-name"
                v-model="form.name"
                type="text"
                autocomplete="name"
                placeholder="Your name"
                required
                :class="inputClass('name')"
                :aria-invalid="!!errors.name"
                :aria-describedby="errors.name ? 'err-name' : undefined"
                @blur="onBlur('name')"
                @input="onInput('name')"
              />
              <p v-if="errors.name" id="err-name" class="mt-1.5 text-xs font-medium text-red-500">{{ errors.name }}</p>
            </div>
            <div>
              <label for="contact-email" class="mb-1.5 block text-sm font-semibold">Email Address <span class="text-red-500" aria-hidden="true">*</span></label>
              <input
                id="contact-email"
                v-model="form.email"
                type="email"
                autocomplete="email"
                placeholder="you@example.com"
                required
                :class="inputClass('email')"
                :aria-invalid="!!errors.email"
                :aria-describedby="errors.email ? 'err-email' : undefined"
                @blur="onBlur('email')"
                @input="onInput('email')"
              />
              <p v-if="errors.email" id="err-email" class="mt-1.5 text-xs font-medium text-red-500">{{ errors.email }}</p>
            </div>
            <div class="sm:col-span-2">
              <label for="contact-subject" class="mb-1.5 block text-sm font-semibold">Subject <span class="text-red-500" aria-hidden="true">*</span></label>
              <input
                id="contact-subject"
                v-model="form.subject"
                type="text"
                placeholder="Job opportunity, collaboration, ..."
                required
                :class="inputClass('subject')"
                :aria-invalid="!!errors.subject"
                :aria-describedby="errors.subject ? 'err-subject' : undefined"
                @blur="onBlur('subject')"
                @input="onInput('subject')"
              />
              <p v-if="errors.subject" id="err-subject" class="mt-1.5 text-xs font-medium text-red-500">{{ errors.subject }}</p>
            </div>
            <div class="sm:col-span-2">
              <label for="contact-message" class="mb-1.5 block text-sm font-semibold">Message <span class="text-red-500" aria-hidden="true">*</span></label>
              <textarea
                id="contact-message"
                v-model="form.message"
                rows="5"
                placeholder="Tell me a little about the role or project..."
                required
                class="resize-y"
                :class="inputClass('message')"
                :aria-invalid="!!errors.message"
                :aria-describedby="errors.message ? 'err-message' : undefined"
                @blur="onBlur('message')"
                @input="onInput('message')"
              />
              <p v-if="errors.message" id="err-message" class="mt-1.5 text-xs font-medium text-red-500">{{ errors.message }}</p>
            </div>

            <!-- Honeypot: hidden from people, often filled by spam bots -->
            <div class="hidden" aria-hidden="true">
              <label for="contact-website">Website</label>
              <input id="contact-website" v-model="form.website" type="text" tabindex="-1" autocomplete="off" />
            </div>
          </div>

          <button
            type="submit"
            class="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-bg transition hover:bg-accent hover:text-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            :disabled="status === 'sending'"
          >
            <Loader2 v-if="status === 'sending'" :size="16" class="animate-spin" />
            <Send v-else :size="16" />
            {{ status === 'sending' ? 'Sending…' : 'Send Message' }}
          </button>

          <!-- Feedback -->
          <div aria-live="polite">
            <div
              v-if="status === 'success'"
              class="mt-5 flex gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"
            >
              <CheckCircle2 :size="18" class="mt-0.5 shrink-0" />
              <p>{{ statusMessage }}</p>
            </div>
            <div
              v-else-if="status === 'error'"
              class="mt-5 flex gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300"
            >
              <AlertCircle :size="18" class="mt-0.5 shrink-0" />
              <p>
                {{ statusMessage }}
                <a :href="mailtoHref" class="font-semibold underline">Email me directly</a>.
              </p>
            </div>
            <div
              v-else-if="status === 'not-configured'"
              class="mt-5 flex gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-800 dark:text-amber-200"
            >
              <Info :size="18" class="mt-0.5 shrink-0" />
              <div>
                <p>{{ statusMessage }}</p>
                <a
                  :href="mailtoHref"
                  class="mt-3 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 font-semibold text-bg transition hover:bg-accent hover:text-white"
                >
                  <Mail :size="15" /> Open in my email app
                </a>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
