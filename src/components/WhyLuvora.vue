<script setup>
import { ref } from 'vue'
import { whyLuvora } from '@/data/whyLuvora'
import { useScrollReveal } from '@/composables/useScrollReveal'

const root = ref(null)
useScrollReveal(root, '[data-reveal]', { stagger: 0.08 })
</script>

<template>
  <section ref="root" class="relative py-28 md:py-40 px-6 md:px-10 bg-charcoal">
    <div class="max-w-[1440px] mx-auto">
      <div class="mb-14 md:mb-20 max-w-2xl">
        <p data-reveal class="eyebrow mb-5">Why LUVORA</p>
        <h2 data-reveal class="font-display text-4xl md:text-6xl text-bone leading-[1.05]">
          Chosen by clients who <span class="gold-text">expect more.</span>
        </h2>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-line">
        <div
          v-for="reason in whyLuvora"
          :key="reason.id"
          data-reveal
          class="group border-b border-r border-line p-8 md:p-10 min-h-[220px] flex flex-col justify-between hover:bg-charcoal-light transition-colors duration-500"
        >
          <span class="w-8 h-8 rounded-full border border-gold-dim group-hover:border-gold group-hover:bg-gold/10 transition-all duration-500" />
          <div>
            <h3 class="font-display text-xl text-bone mb-2">{{ reason.title }}</h3>
            <p class="text-bone-dim text-sm leading-relaxed">{{ reason.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
