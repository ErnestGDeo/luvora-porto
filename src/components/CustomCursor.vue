<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { useInputType } from '@/composables/useInputType'

const { isFinePointer } = useInputType()
const ring = ref(null)
const dot = ref(null)
const isHoveringInteractive = ref(false)

let quickX, quickY, dotX, dotY

function onMove(e) {
  quickX && quickX(e.clientX)
  quickY && quickY(e.clientY)
  dotX && dotX(e.clientX)
  dotY && dotY(e.clientY)
}

function onOver(e) {
  isHoveringInteractive.value = !!e.target.closest('[data-cursor-hover]')
}

onMounted(() => {
  if (!ring.value || !dot.value) return
  quickX = gsap.quickTo(ring.value, 'x', { duration: 0.5, ease: 'power3.out' })
  quickY = gsap.quickTo(ring.value, 'y', { duration: 0.5, ease: 'power3.out' })
  dotX = gsap.quickTo(dot.value, 'x', { duration: 0.15, ease: 'power3.out' })
  dotY = gsap.quickTo(dot.value, 'y', { duration: 0.15, ease: 'power3.out' })

  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerover', onOver)
  document.documentElement.classList.add('has-cursor')
})

onUnmounted(() => {
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerover', onOver)
  document.documentElement.classList.remove('has-cursor')
})
</script>

<template>
  <div v-if="isFinePointer" aria-hidden="true">
    <div
      ref="ring"
      class="pointer-events-none fixed top-0 left-0 z-[200] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-color] duration-300 ease-out"
      :class="isHoveringInteractive
        ? 'w-14 h-14 border-gold bg-gold/10'
        : 'w-8 h-8 border-gold/60 bg-transparent'"
    />
    <div
      ref="dot"
      class="pointer-events-none fixed top-0 left-0 z-[200] -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-gold"
    />
  </div>
</template>
