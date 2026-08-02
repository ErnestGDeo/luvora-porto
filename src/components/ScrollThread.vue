<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const fill = ref(null)
const dot = ref(null)
let st

onMounted(() => {
  if (!fill.value) return
  st = ScrollTrigger.create({
    start: 0,
    end: () => document.documentElement.scrollHeight - window.innerHeight,
    onUpdate: (self) => {
      gsap.set(fill.value, { scaleY: self.progress })
      gsap.set(dot.value, { top: `${self.progress * 100}%` })
    },
  })
})

onUnmounted(() => {
  st && st.kill()
})
</script>

<template>
  <div
    class="fixed right-5 md:right-8 top-1/2 -translate-y-1/2 h-[38vh] w-px hidden sm:block z-40"
    aria-hidden="true"
  >
    <div class="absolute inset-0 bg-line"></div>
    <div
      ref="fill"
      class="absolute inset-0 bg-gold origin-top"
      style="transform: scaleY(0)"
    ></div>
    <div
      ref="dot"
      class="absolute -left-[3px] w-[7px] h-[7px] rounded-full bg-gold-bright shadow-[0_0_8px_var(--color-gold)]"
      style="top: 0%"
    ></div>
  </div>
</template>
