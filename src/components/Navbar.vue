<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { site, navLinks } from '@/data/site'

const scrolled = ref(false)
const menuOpen = ref(false)
const menuEl = ref(null)

function onScroll() {
  scrolled.value = window.scrollY > 40
}

function closeMenu() {
  menuOpen.value = false
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    class="fixed top-0 inset-x-0 z-50 transition-all duration-500"
    :class="scrolled ? 'bg-void/85 backdrop-blur-md border-b border-line/60' : 'bg-transparent border-b border-transparent'"
  >
    <nav class="max-w-[1440px] mx-auto flex items-center justify-between px-6 md:px-10 h-20">
      <a href="#home" class="font-display text-xl tracking-[0.15em] text-bone" data-cursor-hover>
        LUVORA<span class="text-gold">.</span>
      </a>

      <ul class="hidden md:flex items-center gap-10 font-mono text-xs tracking-[0.12em] uppercase">
        <li v-for="link in navLinks" :key="link.href">
          <a :href="link.href" class="text-bone-dim hover:text-gold transition-colors duration-300" data-cursor-hover>
            {{ link.label }}
          </a>
        </li>
      </ul>

      <a
        href="#contact"
        class="hidden md:inline-flex items-center gap-2 border border-gold/50 text-bone hover:bg-gold hover:text-void hover:border-gold px-5 py-2.5 text-xs font-mono uppercase tracking-[0.12em] transition-all duration-300"
        data-cursor-hover
      >
        Start a Project
      </a>

      <button
        class="md:hidden relative z-50 w-9 h-9 flex flex-col items-center justify-center gap-[5px]"
        @click="toggleMenu"
        aria-label="Toggle menu"
      >
        <span
          class="block w-6 h-px bg-bone transition-transform duration-300"
          :class="menuOpen ? 'rotate-45 translate-y-[6px]' : ''"
        />
        <span
          class="block w-6 h-px bg-bone transition-opacity duration-300"
          :class="menuOpen ? 'opacity-0' : 'opacity-100'"
        />
        <span
          class="block w-6 h-px bg-bone transition-transform duration-300"
          :class="menuOpen ? '-rotate-45 -translate-y-[6px]' : ''"
        />
      </button>
    </nav>

    <!-- Mobile menu -->
    <Transition
      enter-active-class="transition duration-400 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-300 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="menuOpen"
        ref="menuEl"
        class="md:hidden fixed inset-0 top-20 bg-void/98 backdrop-blur-sm flex flex-col justify-between px-6 pb-10 pt-6"
      >
        <ul class="flex flex-col gap-1">
          <li v-for="(link, i) in navLinks" :key="link.href" class="border-b border-line/60">
            <a
              :href="link.href"
              class="flex items-center justify-between py-5 font-display text-3xl text-bone hover:text-gold transition-colors"
              @click="closeMenu"
            >
              {{ link.label }}
              <span class="font-mono text-xs text-gold-dim">0{{ i + 1 }}</span>
            </a>
          </li>
        </ul>

        <a
          href="#contact"
          class="mt-8 text-center border border-gold text-bone py-4 font-mono text-xs uppercase tracking-[0.12em]"
          @click="closeMenu"
        >
          Start a Project
        </a>
      </div>
    </Transition>
  </header>
</template>
