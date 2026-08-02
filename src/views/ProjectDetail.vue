<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { getProjectBySlug, projects } from '@/data/projects'
import { useScrollReveal } from '@/composables/useScrollReveal'

const route = useRoute()
const project = computed(() => getProjectBySlug(route.params.slug))

const root = ref(null)
useScrollReveal(root)

const nextProject = computed(() => {
  if (!project.value) return null
  const idx = projects.findIndex((p) => p.slug === project.value.slug)
  return projects[(idx + 1) % projects.length]
})

onMounted(() => window.scrollTo(0, 0))
</script>

<template>
  <div v-if="project" ref="root" class="pt-32 pb-28 px-6 md:px-10">
    <div class="max-w-4xl mx-auto">
      <RouterLink
        to="/#projects"
        data-cursor-hover
        class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-bone-dim hover:text-gold transition-colors duration-300 mb-10"
      >
        ← Back to Projects
      </RouterLink>

      <p data-reveal class="eyebrow mb-4">{{ project.category }}</p>
      <h1 data-reveal class="font-display text-4xl md:text-6xl text-bone leading-[1.05] mb-10">
        {{ project.title }}
      </h1>

      <div
        data-reveal
        class="relative aspect-[16/9] mb-14 bg-gradient-to-br from-charcoal-light via-charcoal to-void overflow-hidden"
      >
        <div class="absolute inset-0 opacity-40 mix-blend-overlay bg-[radial-gradient(circle_at_30%_20%,rgba(198,161,91,0.5),transparent_60%)]" />
      </div>

      <div class="grid md:grid-cols-3 gap-10 mb-14">
        <div data-reveal>
          <p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-gold mb-3">Objective</p>
          <p class="text-bone-dim leading-relaxed">{{ project.objective }}</p>
        </div>
        <div data-reveal>
          <p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-gold mb-3">Services Provided</p>
          <ul class="flex flex-col gap-2">
            <li v-for="s in project.services" :key="s" class="text-bone-dim flex items-center gap-2">
              <span class="w-1 h-1 bg-gold" /> {{ s }}
            </li>
          </ul>
        </div>
        <div data-reveal>
          <p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-gold mb-3">Result</p>
          <p class="text-bone-dim leading-relaxed">{{ project.result }}</p>
        </div>
      </div>

      <div data-reveal class="hairline mb-14"></div>

      <div data-reveal class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <a
          v-if="project.linkUrl"
          :href="project.linkUrl"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-hover
          class="inline-flex items-center gap-3 bg-gold text-void font-mono text-xs uppercase tracking-[0.14em] px-8 py-4 hover:bg-gold-bright transition-colors duration-300"
        >
          {{ project.linkLabel }}
        </a>
        <p v-else class="font-mono text-xs uppercase tracking-[0.12em] text-bone-dim/60">
          {{ project.linkLabel }} — link coming soon
        </p>

        <RouterLink
          :to="`/portfolio/${nextProject.slug}`"
          data-cursor-hover
          class="group inline-flex items-center gap-3 text-bone-dim hover:text-gold transition-colors duration-300"
        >
          <span class="font-mono text-xs uppercase tracking-[0.12em]">Next Project</span>
          <span class="font-display text-lg">{{ nextProject.title }}</span>
          <span class="group-hover:translate-x-1 transition-transform duration-300">→</span>
        </RouterLink>
      </div>
    </div>
  </div>

  <div v-else class="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center">
    <p class="eyebrow mb-4">Not Found</p>
    <h1 class="font-display text-3xl text-bone mb-6">We couldn't find that project.</h1>
    <RouterLink to="/" class="text-gold hover:text-gold-bright transition-colors">← Back home</RouterLink>
  </div>
</template>
