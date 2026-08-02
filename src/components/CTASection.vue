<script setup>
import { ref } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'

const root = ref(null)
useScrollReveal(root)
</script>

<template>
  <section ref="root" class="relative py-32 md:py-48 px-6 md:px-10 text-center overflow-hidden">
    <div class="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <div class="w-[42rem] h-[42rem] rounded-full bg-gold/8 blur-[140px]" />
    </div>

    <div class="relative max-w-3xl mx-auto">
      <p data-reveal class="eyebrow mb-6">Let's Talk</p>
      <h2 data-reveal class="font-display text-4xl sm:text-5xl md:text-7xl text-bone leading-[1.05]">
        Have an idea<br />in mind?
      </h2>
      <p data-reveal class="mt-6 font-display text-2xl md:text-3xl gold-text">
        Let's turn your vision into reality.
      </p>

      <a
        href="#contact"
        data-reveal
        data-cursor-hover
        class="inline-flex items-center gap-3 mt-12 bg-gold text-void font-mono text-xs uppercase tracking-[0.14em] px-9 py-5 hover:bg-gold-bright transition-colors duration-300"
      >
        Start a Conversation
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M5 12h14M13 6l6 6-6 6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </a>
    </div>
  </section>
</template>
