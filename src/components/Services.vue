<script setup>
import { ref } from 'vue'
import { services } from '@/data/services'
import { useScrollReveal } from '@/composables/useScrollReveal'
import ServiceCard from './ServiceCard.vue'

const root = ref(null)
useScrollReveal(root)
</script>

<template>
  <section id="services" ref="root" class="relative py-28 md:py-40 px-6 md:px-10">
    <div class="max-w-[1440px] mx-auto">
      <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
        <div>
          <p data-reveal class="eyebrow mb-5">What We Do</p>
          <h2 data-reveal class="font-display text-4xl md:text-6xl text-bone leading-[1.05] max-w-2xl">
            Three disciplines. <span class="gold-text">One studio.</span>
          </h2>
        </div>
        <p data-reveal class="text-bone-dim max-w-sm md:text-right leading-relaxed">
          Every engagement draws on one, two, or all three — whatever it takes to get your idea
          to a finished, working result.
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-5">
        <ServiceCard v-for="service in services" :key="service.id" :service="service" />
      </div>
    </div>
  </section>
</template>
