<script setup>
import { ref, reactive } from 'vue'
import { site, gmailComposeUrl } from '@/data/site'
import { useScrollReveal } from '@/composables/useScrollReveal'

const root = ref(null)
useScrollReveal(root)

const form = reactive({
  name: '',
  email: '',
  company: '',
  service: '',
  message: '',
})

const errors = reactive({})
const submitted = ref(false)

const serviceOptions = [
  'Digitalization & Technology',
  'Spatial & Visual Design',
  'Social Media & Content',
  'Not sure yet',
]

function validate() {
  errors.name = form.name.trim() ? '' : 'Please enter your name.'
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? '' : 'Please enter a valid email.'
  errors.message = form.message.trim().length >= 10 ? '' : 'Tell us a little more (10+ characters).'
  return !errors.name && !errors.email && !errors.message
}

function handleSubmit() {
  submitted.value = false
  if (!validate()) return

  // No backend wired up yet — routes the message through the user's own
  // Gmail compose window pre-filled with the form content.
  const body = [
    `Name: ${form.name}`,
    `Company: ${form.company || '—'}`,
    `Service interested in: ${form.service || '—'}`,
    '',
    form.message,
  ].join('\n')

  window.location.href = gmailComposeUrl({
    subject: `New project inquiry from ${form.name}`,
    body,
  })
  submitted.value = true
}
</script>

<template>
  <section id="contact" ref="root" class="relative py-28 md:py-40 px-6 md:px-10 bg-charcoal">
    <div class="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-6">
      <div class="lg:col-span-5">
        <p data-reveal class="eyebrow mb-5">Contact</p>
        <h2 data-reveal class="font-display text-4xl md:text-6xl text-bone leading-[1.05] mb-8">
          Let's work<br /><span class="gold-text">together.</span>
        </h2>
        <p data-reveal class="text-bone-dim leading-relaxed max-w-sm mb-10">
          Tell us what you're building. We'll get back to you within one to two business days.
        </p>

        <div data-reveal class="flex flex-col gap-3">
          <a
            :href="gmailComposeUrl()"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            class="group flex items-center justify-between border border-line hover:border-gold px-6 py-5 transition-colors duration-400"
          >
            <span>
              <span class="block font-mono text-[0.65rem] uppercase tracking-[0.14em] text-bone-dim mb-1">Email</span>
              <span class="block text-bone group-hover:text-gold transition-colors duration-300">{{ site.email }}</span>
            </span>
            <span class="text-bone-dim group-hover:text-gold group-hover:translate-x-1 transition-all duration-300">→</span>
          </a>

          <a
            :href="site.instagram"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            class="group flex items-center justify-between border border-line hover:border-gold px-6 py-5 transition-colors duration-400"
          >
            <span>
              <span class="block font-mono text-[0.65rem] uppercase tracking-[0.14em] text-bone-dim mb-1">Instagram</span>
              <span class="block text-bone group-hover:text-gold transition-colors duration-300">@luvora</span>
            </span>
            <span class="text-bone-dim group-hover:text-gold group-hover:translate-x-1 transition-all duration-300">→</span>
          </a>

          <a
            :href="site.tiktok"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            class="group flex items-center justify-between border border-line hover:border-gold px-6 py-5 transition-colors duration-400"
          >
            <span>
              <span class="block font-mono text-[0.65rem] uppercase tracking-[0.14em] text-bone-dim mb-1">TikTok</span>
              <span class="block text-bone group-hover:text-gold transition-colors duration-300">@luvora</span>
            </span>
            <span class="text-bone-dim group-hover:text-gold group-hover:translate-x-1 transition-all duration-300">→</span>
          </a>
        </div>
      </div>

      <div class="lg:col-span-1"></div>

      <form data-reveal class="lg:col-span-6 flex flex-col gap-5" novalidate @submit.prevent="handleSubmit">
        <div class="grid sm:grid-cols-2 gap-5">
          <div>
            <label class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-bone-dim" for="name">Name</label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              class="mt-2 w-full bg-transparent border-b border-line focus:border-gold outline-none py-3 text-bone placeholder:text-bone-dim/50 transition-colors"
              placeholder="Your name"
            />
            <p v-if="errors.name" class="text-xs text-gold-bright mt-2">{{ errors.name }}</p>
          </div>
          <div>
            <label class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-bone-dim" for="email">Email</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              class="mt-2 w-full bg-transparent border-b border-line focus:border-gold outline-none py-3 text-bone placeholder:text-bone-dim/50 transition-colors"
              placeholder="you@company.com"
            />
            <p v-if="errors.email" class="text-xs text-gold-bright mt-2">{{ errors.email }}</p>
          </div>
        </div>

        <div>
          <label class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-bone-dim" for="company">Company / Business</label>
          <input
            id="company"
            v-model="form.company"
            type="text"
            class="mt-2 w-full bg-transparent border-b border-line focus:border-gold outline-none py-3 text-bone placeholder:text-bone-dim/50 transition-colors"
            placeholder="Optional"
          />
        </div>

        <div>
          <label class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-bone-dim" for="service">Service Interested In</label>
          <select
            id="service"
            v-model="form.service"
            class="mt-2 w-full bg-transparent border-b border-line focus:border-gold outline-none py-3 text-bone appearance-none transition-colors"
          >
            <option value="" disabled selected class="bg-charcoal">Select a service</option>
            <option v-for="opt in serviceOptions" :key="opt" :value="opt" class="bg-charcoal">{{ opt }}</option>
          </select>
        </div>

        <div>
          <label class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-bone-dim" for="message">Message</label>
          <textarea
            id="message"
            v-model="form.message"
            rows="4"
            class="mt-2 w-full bg-transparent border-b border-line focus:border-gold outline-none py-3 text-bone placeholder:text-bone-dim/50 transition-colors resize-none"
            placeholder="Tell us about your project"
          />
          <p v-if="errors.message" class="text-xs text-gold-bright mt-2">{{ errors.message }}</p>
        </div>

        <button
          type="submit"
          data-cursor-hover
          class="mt-4 self-start bg-gold text-void font-mono text-xs uppercase tracking-[0.14em] px-8 py-4 hover:bg-gold-bright transition-colors duration-300"
        >
          Send Message
        </button>

        <p v-if="submitted" class="text-sm text-gold-bright">
          Opening Gmail with your message pre-filled — just hit send from there.
        </p>
      </form>
    </div>
  </section>
</template>
