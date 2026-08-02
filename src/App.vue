<script setup>
import { onMounted } from 'vue'
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
import CustomCursor from '@/components/CustomCursor.vue'
import ScrollThread from '@/components/ScrollThread.vue'
import { useLenis, getLenis } from '@/composables/useLenis'

// Initialized synchronously in setup (not onMounted) so Lenis is ready
// before child components mount and register their own ScrollTriggers.
useLenis()

onMounted(() => {
  // Route every in-page anchor link through Lenis so smooth scroll stays
  // consistent whether the link lives in the navbar, footer, or a section.
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"]')
    if (!anchor) return
    const id = anchor.getAttribute('href')
    if (!id || id === '#') return
    const el = document.querySelector(id)
    if (!el) return
    e.preventDefault()
    const lenis = getLenis()
    if (lenis) {
      lenis.scrollTo(el, { offset: -70, duration: 1.4 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
    history.pushState(null, '', id)
  })
})
</script>

<template>
  <div class="noise-overlay"></div>
  <CustomCursor />
  <ScrollThread />
  <Navbar />
  <main>
    <RouterView />
  </main>
  <Footer />
</template>
