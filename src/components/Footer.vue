<script setup>
import { site, navLinks } from '@/data/site'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="relative px-6 md:px-10 pt-16 pb-8 border-t border-line">
    <div class="max-w-[1440px] mx-auto">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-14">
        <div>
          <a href="#home" class="font-display text-3xl tracking-[0.1em] text-bone">
            LUVORA<span class="text-gold">.</span>
          </a>
          <p class="text-bone-dim text-sm mt-4 max-w-xs leading-relaxed">
            A creative technology studio helping businesses turn ideas into digital experience.
          </p>
        </div>

        <ul class="flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-[0.12em] text-bone-dim">
          <li v-for="link in navLinks" :key="link.href">
            <a :href="link.href" class="hover:text-gold transition-colors duration-300">{{ link.label }}</a>
          </li>
        </ul>
      </div>

      <div class="hairline mb-8"></div>

      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-bone-dim/70 font-mono text-[0.7rem] tracking-[0.06em]">
        <p>&copy; {{ year }} LUVORA. All rights reserved.</p>
        <div class="flex gap-6">
          <a :href="`mailto:${site.email}`" class="hover:text-gold transition-colors duration-300">{{ site.email }}</a>
          <a :href="site.instagram" target="_blank" rel="noopener noreferrer" class="hover:text-gold transition-colors duration-300">Instagram</a>
          <a :href="site.tiktok" target="_blank" rel="noopener noreferrer" class="hover:text-gold transition-colors duration-300">TikTok</a>
        </div>
      </div>
    </div>
  </footer>
</template>
