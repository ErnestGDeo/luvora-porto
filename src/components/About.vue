<script setup>
import { ref } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'

const root = ref(null)
useScrollReveal(root)
</script>

<template>
  <section id="about" ref="root" class="relative py-28 md:py-40 px-6 md:px-10">
    <div class="max-w-[1440px] mx-auto grid md:grid-cols-12 gap-10 md:gap-6">
      <div class="md:col-span-4">
        <p data-reveal class="eyebrow mb-5">About Us</p>
        <h2 data-reveal class="font-display text-4xl md:text-5xl leading-[1.05] text-bone">
          Not just a vendor.<br />A partner in what<br />you're building.
        </h2>
      </div>

      <div class="md:col-span-1 hidden md:flex justify-center">
        <div class="w-px h-full bg-line"></div>
      </div>

      <div class="md:col-span-7 flex flex-col gap-6 text-bone-dim text-base md:text-lg leading-relaxed">
        <p data-reveal>
          LUVORA exists for the moment an idea outgrows a notebook — when a founder, a brand,
          or a team has something worth building and needs someone who can carry it the rest
          of the way.
        </p>
        <p data-reveal>
          We work at the point where technology, design, and story meet. That means a website
          isn't just pages and code to us, an interior isn't just a render, and a content
          calendar isn't just a schedule — each one is a piece of how your business is
          understood by the people who matter to it.
        </p>
        <p data-reveal>
          We don't sell services. We help you create things with a purpose behind them — built
          with enough craft that they hold up under scrutiny, and enough clarity that they
          actually move your business forward.
        </p>

        <div data-reveal class="hairline my-4"></div>

        <div class="grid grid-cols-3 gap-6">
          <div>
            <p class="font-display text-3xl md:text-4xl text-gold">40+</p>
            <p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-bone-dim mt-1">Projects Delivered</p>
          </div>
          <div>
            <p class="font-display text-3xl md:text-4xl text-gold">3</p>
            <p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-bone-dim mt-1">Core Disciplines</p>
          </div>
          <div>
            <p class="font-display text-3xl md:text-4xl text-gold">1</p>
            <p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-bone-dim mt-1">Team, End to End</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
