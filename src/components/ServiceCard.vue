<script setup>
defineProps({
  service: { type: Object, required: true },
})
</script>

<template>
  <article
    data-reveal
    data-cursor-hover
    class="group relative border border-line hover:border-gold/60 p-8 md:p-10 flex flex-col justify-between min-h-[420px] overflow-hidden transition-colors duration-500"
  >
    <!-- Glow -->
    <div
      class="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gold/0 group-hover:bg-gold/15 blur-[80px] transition-all duration-700"
      aria-hidden="true"
    />

    <div class="relative">
      <div class="flex items-start justify-between">
        <span class="font-mono text-xs text-gold-dim group-hover:text-gold transition-colors duration-500">
          {{ service.index }}
        </span>
        <span
          class="w-9 h-9 border border-line group-hover:border-gold rounded-full flex items-center justify-center transition-all duration-500 group-hover:scale-110"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-gold-dim group-hover:bg-gold transition-colors duration-500" />
        </span>
      </div>

      <h3 class="font-display text-2xl md:text-[1.7rem] leading-tight text-bone mt-8 group-hover:translate-x-1 transition-transform duration-500">
        {{ service.category }}
      </h3>
      <p class="text-gold/90 font-mono text-xs uppercase tracking-[0.1em] mt-3">
        {{ service.tagline }}
      </p>
    </div>

    <div class="relative mt-8">
      <p class="text-bone-dim text-sm leading-relaxed mb-6">
        {{ service.description }}
      </p>
      <ul class="flex flex-col gap-2 border-t border-line pt-5">
        <li
          v-for="offer in service.offerings"
          :key="offer"
          class="flex items-center gap-3 text-sm text-bone-dim group-hover:text-bone transition-colors duration-500"
        >
          <span class="w-1 h-1 bg-gold-dim group-hover:bg-gold transition-colors duration-500" />
          {{ offer }}
        </li>
      </ul>
    </div>
  </article>
</template>
