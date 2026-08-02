import Lenis from 'lenis'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { onBeforeUnmount } from 'vue'

gsap.registerPlugin(ScrollTrigger)

let lenisInstance = null

// Initialized synchronously (called from script setup, not onMounted) so that
// child components mounting immediately after have a working Lenis instance
// to hook into — mirrors the LUVORA Interiors fix for mount-timing races.
export function useLenis() {
  if (!lenisInstance && typeof window !== 'undefined') {
    lenisInstance = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisInstance.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenisInstance.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      lenisInstance.stop()
    }
  }

  onBeforeUnmount(() => {
    // Keep the singleton alive across route changes within the SPA;
    // only relevant if this becomes a fully unmounted multi-page app.
  })

  return lenisInstance
}

export function getLenis() {
  return lenisInstance
}
