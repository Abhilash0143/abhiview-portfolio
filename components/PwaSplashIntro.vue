<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const visible = ref(false)
const fading = ref(false)

let fadeTimer: ReturnType<typeof setTimeout> | null = null
let hideTimer: ReturnType<typeof setTimeout> | null = null

function dismissSplash() {
  if (!visible.value || fading.value) return
  fading.value = true
  if (typeof document !== 'undefined') {
    document.documentElement.style.overflow = ''
  }
  hideTimer = setTimeout(() => {
    visible.value = false
  }, 420)
}

onMounted(() => {
  if (typeof window === 'undefined') return

  const isStandalone =
    window.matchMedia('(display-mode: fullscreen)').matches ||
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true

  const forceIntro = new URLSearchParams(window.location.search).get('intro') === '1'
  let alreadySeen = false
  try {
    alreadySeen = sessionStorage.getItem('abhiview_intro_seen') === '1'
    sessionStorage.setItem('abhiview_intro_seen', '1')
  } catch {
    // Ignore storage access errors in private browsing modes
  }

  // Play on installed PWA cold launch, first session visit, or ?intro=1 preview
  if (!isStandalone && alreadySeen && !forceIntro) return

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  visible.value = true
  document.documentElement.style.overflow = 'hidden'

  fadeTimer = setTimeout(dismissSplash, reducedMotion ? 450 : 1450)
})

onUnmounted(() => {
  if (fadeTimer) clearTimeout(fadeTimer)
  if (hideTimer) clearTimeout(hideTimer)
  if (typeof document !== 'undefined') {
    document.documentElement.style.overflow = ''
  }
})
</script>

<template>
  <div
    v-if="visible"
    role="presentation"
    aria-hidden="true"
    :class="[
      'fixed inset-0 z-[100] bg-[#0A0A0C] flex flex-col items-center justify-center px-6 select-none cursor-pointer transition-all duration-500 ease-out',
      fading ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100',
    ]"
    @click="dismissSplash"
  >
    <!-- Soft Obsidian + Gold Radial Glow -->
    <div
      class="splash-glow pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl"
      style="background: radial-gradient(circle, rgba(245, 158, 11, 0.24) 0%, rgba(245, 158, 11, 0.05) 48%, transparent 72%)"
    ></div>

    <!-- Centered Brand Choreography -->
    <div class="relative flex flex-col items-center">
      <!-- Orbital Ring Flash Behind Emblem -->
      <div class="relative flex items-center justify-center">
        <div class="splash-ring pointer-events-none absolute w-32 h-32 sm:w-40 sm:h-40 rounded-full border border-amber-400/35"></div>

        <!-- Full ABHIVIEW Logo with Gold Sweep Reveal -->
        <div class="splash-logo relative overflow-hidden px-2 py-1">
          <img
            src="/logos/abhiview-logo.png"
            alt="ABHIVIEW"
            class="h-14 sm:h-20 w-auto object-contain drop-shadow-[0_12px_32px_rgba(245,158,11,0.22)]"
          />
          <div class="splash-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2"></div>
        </div>
      </div>

      <!-- Hairline Gold Rule + Subtitle Fade Up -->
      <div class="splash-line h-[1px] bg-gradient-to-r from-transparent via-amber-400/80 to-transparent mt-4"></div>

      <span class="splash-tag mt-3 font-mono text-[10px] sm:text-xs uppercase tracking-[0.32em] text-zinc-400">
        Design &bull; Engineering
      </span>
    </div>
  </div>
</template>

<style scoped>
.splash-glow {
  animation: splashGlowPulse 1.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.splash-ring {
  animation: splashRingExpand 1.15s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.splash-logo {
  animation: splashLogoIn 0.72s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.splash-sheen {
  background: linear-gradient(
    115deg,
    transparent 0%,
    rgba(255, 255, 255, 0.08) 38%,
    rgba(251, 191, 36, 0.42) 50%,
    transparent 68%
  );
  animation: splashSheenSweep 0.9s 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  opacity: 0;
}

.splash-line {
  width: 0;
  animation: splashLineGrow 0.65s 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.splash-tag {
  opacity: 0;
  transform: translateY(8px);
  animation: splashTagUp 0.55s 0.48s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes splashGlowPulse {
  0% {
    opacity: 0;
    transform: scale(0.55);
  }
  45% {
    opacity: 1;
    transform: scale(1.06);
  }
  100% {
    opacity: 0.78;
    transform: scale(1);
  }
}

@keyframes splashRingExpand {
  0% {
    opacity: 0.9;
    transform: scale(0.45) rotate(-35deg);
  }
  70% {
    opacity: 0.35;
    transform: scale(1.28) rotate(20deg);
  }
  100% {
    opacity: 0;
    transform: scale(1.5) rotate(35deg);
  }
}

@keyframes splashLogoIn {
  0% {
    opacity: 0;
    transform: scale(0.84) translateY(10px);
    filter: blur(6px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
    filter: blur(0);
  }
}

@keyframes splashSheenSweep {
  0% {
    opacity: 0;
    transform: translateX(-60%);
  }
  20% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translateX(360%);
  }
}

@keyframes splashLineGrow {
  from {
    width: 0;
    opacity: 0;
  }
  to {
    width: 11rem;
    opacity: 1;
  }
}

@keyframes splashTagUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .splash-glow,
  .splash-ring,
  .splash-logo,
  .splash-sheen,
  .splash-line,
  .splash-tag {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    filter: none !important;
  }
  .splash-line {
    width: 11rem;
  }
}
</style>
