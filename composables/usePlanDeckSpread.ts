import { computed, onMounted, onUnmounted, ref, type Ref } from 'vue'

/**
 * Animates side plan cards (LaunchPad & Sovereign Build) fanning smoothly out
 * from behind the central Growth Engine card based on viewport scroll position.
 */
export function usePlanDeckSpread(gridRef: Ref<HTMLElement | null>) {
  const spread = ref(0)
  const isDesktop = ref(false)

  let rafId = 0
  let targetSpread = 0
  let lastTime = 0

  function computeTargetSpread(): number {
    if (!gridRef.value || typeof window === 'undefined') return 0
    if (window.innerWidth < 1024) return 1

    const rect = gridRef.value.getBoundingClientRect()
    const vh = window.innerHeight || 900
    const startY = vh * 0.9
    const endY = vh * 0.42
    const raw = Math.min(1, Math.max(0, (startY - rect.top) / Math.max(1, startY - endY)))
    return 1 - Math.pow(1 - raw, 3)
  }

  function stepAnimation(now: number) {
    const dt = lastTime ? Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000)) : 0.016
    lastTime = now
    targetSpread = computeTargetSpread()
    const alpha = 1 - Math.exp(-10 * dt)
    spread.value += (targetSpread - spread.value) * alpha

    if (Math.abs(targetSpread - spread.value) > 0.002) {
      rafId = requestAnimationFrame(stepAnimation)
    } else {
      spread.value = targetSpread
      rafId = 0
      lastTime = 0
    }
  }

  function kickAnimation() {
    targetSpread = computeTargetSpread()
    if (!rafId && Math.abs(targetSpread - spread.value) > 0.002) {
      lastTime = performance.now()
      rafId = requestAnimationFrame(stepAnimation)
    }
  }

  function onResize() {
    if (typeof window === 'undefined') return
    isDesktop.value = window.innerWidth >= 1024
    kickAnimation()
  }

  onMounted(() => {
    isDesktop.value = window.innerWidth >= 1024
    window.addEventListener('scroll', kickAnimation, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    kickAnimation()
  })

  onUnmounted(() => {
    if (rafId) cancelAnimationFrame(rafId)
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', kickAnimation)
      window.removeEventListener('resize', onResize)
    }
  })

  const leftCardStyle = computed(() => {
    if (!isDesktop.value) return undefined
    const t = 1 - spread.value
    return {
      transform: `translate3d(${(t * 104).toFixed(2)}%, ${(t * 16).toFixed(1)}px, 0) rotate(${(t * -4.2).toFixed(2)}deg) scale(${(0.92 + spread.value * 0.08).toFixed(3)})`,
    }
  })

  const centerCardStyle = computed(() => {
    if (!isDesktop.value) return undefined
    return {
      transform: `translate3d(0, ${(spread.value * -6).toFixed(1)}px, 0) scale(${(0.98 + spread.value * 0.02).toFixed(3)})`,
    }
  })

  const rightCardStyle = computed(() => {
    if (!isDesktop.value) return undefined
    const t = 1 - spread.value
    return {
      transform: `translate3d(${(-t * 104).toFixed(2)}%, ${(t * 16).toFixed(1)}px, 0) rotate(${(t * 4.2).toFixed(2)}deg) scale(${(0.92 + spread.value * 0.08).toFixed(3)})`,
    }
  })

  const wingsHidden = computed(() => isDesktop.value && spread.value < 0.35)

  return {
    leftCardStyle,
    centerCardStyle,
    rightCardStyle,
    wingsHidden,
  }
}
