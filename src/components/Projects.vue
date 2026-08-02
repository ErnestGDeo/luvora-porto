<script setup>
import { ref } from 'vue'
import { projects } from '@/data/projects'
import { useScrollReveal } from '@/composables/useScrollReveal'
import ProjectCard from './ProjectCard.vue'

const root = ref(null)
useScrollReveal(root, '[data-reveal]', { stagger: 0.1 })
</script>

<template>
  <section id="projects" ref="root" class="relative py-28 md:py-40 px-6 md:px-10">
    <div class="max-w-[1440px] mx-auto">
      <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
        <div>
          <p data-reveal class="eyebrow mb-5">Selected Works</p>
          <h2 data-reveal class="font-display text-4xl md:text-6xl text-bone leading-[1.05] max-w-2xl">
            Ideas we've helped <span class="gold-text">take shape.</span>
          </h2>
        </div>
        <p data-reveal class="text-bone-dim max-w-sm md:text-right leading-relaxed">
          A small selection across technology, spatial design, and content — each one built to
          solve something specific.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-5">
        <ProjectCard v-for="project in projects" :key="project.slug" :project="project" />
      </div>
    </div>
  </section>
</template>
