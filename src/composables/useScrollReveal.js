import { onMounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Applies a staggered fade/slide reveal to every element matching `selector`
 * inside `rootEl` once it scrolls into view. Call inside script setup with a
 * template ref; runs on mount.
 */
export function useScrollReveal(rootEl, selector = '[data-reveal]', options = {}) {
  onMounted(() => {
    const root = rootEl.value || rootEl
    if (!root) return
    const targets = root.querySelectorAll ? root.querySelectorAll(selector) : []
    if (!targets.length) return

    gsap.set(targets, { opacity: 0, y: options.y ?? 28 })

    ScrollTrigger.batch(targets, {
      start: 'top 85%',
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: options.duration ?? 0.9,
          ease: 'power3.out',
          stagger: options.stagger ?? 0.12,
        })
      },
    })
  })
}
