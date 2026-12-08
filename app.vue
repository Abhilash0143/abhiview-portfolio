<script setup lang="ts">
useHead({
  title: 'Abhilash S. — Full-Stack Engineer, Designer & Web Architect',
})

const { toastMessage, toastVisible } = usePortfolioApp()
</script>

<template>
  <div class="min-h-screen flex flex-col bg-obsidian text-alabaster relative overflow-x-clip">
    <PwaSplashIntro />
    <KineticBackdrop />

    <SiteHeader />

    <main class="relative z-10 flex-1 w-full max-w-[78rem] mx-auto px-5 sm:pl-8 sm:pr-24 xl:px-8">
      <NuxtPage />
    </main>

    <SiteFooter />

    <!-- Global Toast Notification -->
    <div
      id="toast"
      role="status"
      aria-live="polite"
      :class="[
        'fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-zinc-900/95 border border-amber-500/40 backdrop-blur-md shadow-2xl flex items-center gap-2.5 font-mono text-xs text-alabaster transition-all duration-300 pointer-events-none',
        toastVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0',
      ]"
    >
      <span class="w-2 h-2 rounded-full bg-amber-400"></span>
      <span id="toast-message">{{ toastMessage }}</span>
    </div>
  </div>
</template>
