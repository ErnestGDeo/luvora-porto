<script setup>
defineProps({
  project: { type: Object, required: true },
})

const sizeClasses = {
  lg: 'md:col-span-8 aspect-[16/10]',
  md: 'md:col-span-6 aspect-[4/3]',
  sm: 'md:col-span-4 aspect-[3/4]',
}
</script>

<template>
  <RouterLink
    :to="`/portfolio/${project.slug}`"
    data-reveal
    data-cursor-hover
    class="group relative block overflow-hidden col-span-1"
    :class="sizeClasses[project.size] || 'md:col-span-6 aspect-[4/3]'"
  >
    <!-- Placeholder image surface -->
    <div
      class="absolute inset-0 bg-gradient-to-br from-charcoal-light via-charcoal to-void transition-transform duration-[1200ms] ease-out group-hover:scale-110"
    >
      <div class="absolute inset-0 opacity-40 mix-blend-overlay bg-[radial-gradient(circle_at_30%_20%,rgba(198,161,91,0.5),transparent_60%)]" />
    </div>

    <!-- Dark overlay + gold accent line -->
    <div class="absolute inset-0 bg-void/10 group-hover:bg-void/55 transition-colors duration-500" />
    <div
      class="absolute left-0 bottom-0 h-[3px] w-0 bg-gold group-hover:w-full transition-all duration-700 ease-out"
    />

    <div class="relative h-full flex flex-col justify-between p-6 md:p-8">
      <div class="flex items-center justify-between">
        <span class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-gold bg-void/50 backdrop-blur-sm px-3 py-1.5">
          {{ project.category }}
        </span>
        <span
          class="w-9 h-9 rounded-full border border-bone/30 flex items-center justify-center opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-500"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="text-bone">
            <path d="M7 17L17 7M17 7H8M17 7V16" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
      </div>

      <div class="translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
        <h3 class="font-display text-2xl md:text-3xl text-bone leading-tight">{{ project.title }}</h3>
        <p class="text-bone-dim text-sm mt-2 max-w-xs opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
          {{ project.excerpt }}
        </p>
      </div>
    </div>
  </RouterLink>
</template>
