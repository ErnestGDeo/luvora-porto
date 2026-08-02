import { ref, onMounted, onUnmounted } from 'vue'

// Tracks whether the current input is a fine pointer (mouse/trackpad) so
// components can decide whether to show the custom cursor, hover states, etc.
export function useInputType() {
  const isFinePointer = ref(false)

  const mql = typeof window !== 'undefined' ? window.matchMedia('(pointer: fine)') : null

  const update = () => {
    isFinePointer.value = !!mql && mql.matches
  }

  onMounted(() => {
    update()
    mql && mql.addEventListener('change', update)
  })

  onUnmounted(() => {
    mql && mql.removeEventListener('change', update)
  })

  return { isFinePointer }
}
