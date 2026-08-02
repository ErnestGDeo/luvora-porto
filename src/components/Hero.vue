<script setup>
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import SplitType from 'split-type'
import { site } from '@/data/site'

const headlineEl = ref(null)
const linePath = ref(null)

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const split = headlineEl.value
    ? new SplitType(headlineEl.value, { types: 'lines,words' })
    : null

  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

  if (reduced) {
    if (split) gsap.set(split.words, { opacity: 1, y: 0 })
    gsap.set('[data-hero-fade]', { opacity: 1, y: 0 })
    return
  }

  if (linePath.value) {
    const length = linePath.value.getTotalLength()
    gsap.set(linePath.value, { strokeDasharray: length, strokeDashoffset: length })
    tl.to(linePath.value, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' }, 0)
  }

  if (split) {
    gsap.set(split.words, { opacity: 0, y: '110%' })
    tl.to(split.words, { opacity: 1, y: '0%', duration: 1, stagger: 0.04 }, 0.5)
  }

  tl.to('[data-hero-fade]', { opacity: 1, y: 0, duration: 0.9, stagger: 0.15 }, 1.1)
})
</script>

<template>
  <section id="home" class="relative min-h-[100svh] flex flex-col justify-center overflow-hidden px-6 md:px-10 pt-28 pb-16">
    <!-- Ambient gold glow -->
    <div class="pointer-events-none absolute -top-40 -right-40 w-[36rem] h-[36rem] rounded-full bg-gold/10 blur-[120px]" aria-hidden="true" />
    <div class="pointer-events-none absolute bottom-0 left-0 w-[26rem] h-[26rem] rounded-full bg-gold/5 blur-[100px]" aria-hidden="true" />

    <!-- Signature: a single gold line drawing itself, running the width of the hero -->
    <svg
      class="pointer-events-none absolute inset-x-0 top-[58%] md:top-1/2 w-full h-24 md:h-40"
      viewBox="0 0 1440 200"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        ref="linePath"
        d="M0,140 C240,40 420,180 720,100 C1020,20 1200,160 1440,60"
        fill="none"
        stroke="url(#goldGrad)"
        stroke-width="1.2"
      />
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#7a6636" />
          <stop offset="50%" stop-color="#e8c883" />
          <stop offset="100%" stop-color="#c6a15b" />
        </linearGradient>
      </defs>
    </svg>

    <div class="relative max-w-[1440px] mx-auto w-full">
      <p data-hero-fade class="eyebrow opacity-0 translate-y-4 mb-6">Creative Technology Studio</p>

      <h1
        ref="headlineEl"
        class="font-display font-semibold text-[13vw] sm:text-[9vw] md:text-[6.2vw] leading-[0.98] tracking-[-0.01em] text-bone max-w-5xl"
      >
        Where Vision Becomes <span class="gold-text">Digital Experience.</span>
      </h1>

      <p data-hero-fade class="opacity-0 translate-y-4 mt-8 max-w-lg text-bone-dim text-base md:text-lg leading-relaxed">
        LUVORA helps businesses turn ideas into technology, visual design, and social presence —
        crafted with the precision of a studio and the strategy of a partner.
      </p>

      <div data-hero-fade class="opacity-0 translate-y-4 mt-10 flex flex-wrap items-center gap-4">
        <a
          href="#projects"
          class="inline-flex items-center gap-2 bg-gold text-void font-mono text-xs uppercase tracking-[0.12em] px-7 py-4 hover:bg-gold-bright transition-colors duration-300"
          data-cursor-hover
        >
          Explore Our Work
        </a>
        <a
          href="#contact"
          class="inline-flex items-center gap-2 border border-line text-bone font-mono text-xs uppercase tracking-[0.12em] px-7 py-4 hover:border-gold hover:text-gold transition-colors duration-300"
          data-cursor-hover
        >
          Start a Project
        </a>
      </div>
    </div>

    <div data-hero-fade class="opacity-0 translate-y-4 relative max-w-[1440px] mx-auto w-full mt-16 flex items-center gap-4 text-bone-dim/70">
      <span class="font-mono text-[0.65rem] uppercase tracking-[0.18em]">Scroll</span>
      <span class="hairline flex-1"></span>
    </div>
  </section>
</template>
