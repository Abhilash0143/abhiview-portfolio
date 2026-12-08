<script setup lang="ts">
import { computed, ref, watch } from 'vue'

export type PageId = 'work' | 'about' | 'services' | 'plans' | 'compare' | 'contact'

const route = useRoute()
const mobileMenuOpen = ref(false)

const navItems: { id: PageId; label: string; to: string }[] = [
  { id: 'work', label: 'Home', to: '/' },
  { id: 'about', label: 'About', to: '/about' },
  { id: 'services', label: 'Services', to: '/services' },
  { id: 'plans', label: 'Plans', to: '/plans' },
  { id: 'compare', label: 'Compare', to: '/compare' },
  { id: 'contact', label: 'Contact', to: '/contact' },
]

const activePage = computed<PageId>(() => {
  const path = route.path
  if (path.startsWith('/about')) return 'about'
  if (path.startsWith('/services')) return 'services'
  if (path.startsWith('/plans')) return 'plans'
  if (path.startsWith('/compare')) return 'compare'
  if (path.startsWith('/contact')) return 'contact'
  return 'work'
})

watch(
  () => route.fullPath,
  () => {
    mobileMenuOpen.value = false
  },
)
</script>

<template>
  <header class="sticky top-0 z-30 backdrop-blur-md bg-[#0A0A0C]/85 border-b border-white/[0.06]">
    <div class="w-full max-w-[78rem] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
      <NuxtLink to="/" class="flex items-center group shrink-0">
        <img
          src="/logos/abhiview-mark.png"
          alt="abhiview — Abhilash S."
          class="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </NuxtLink>

      <!-- Desktop Direct Page Navigation -->
      <nav
        aria-label="Primary Pages"
        class="hidden md:flex items-center gap-1.5 p-1 rounded-xl bg-zinc-900/90 border border-white/[0.07]"
      >
        <NuxtLink
          v-for="item in navItems"
          :key="item.id"
          :to="item.to"
          :data-nav="item.id"
          :class="['nav-pill px-3.5 py-1.5 rounded-lg text-xs text-zinc-300 hover:text-white', { active: activePage === item.id }]"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-2.5">
        <a
          href="https://github.com/Abhilash0143"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-xs font-mono text-zinc-300 hover:border-amber-500/50 hover:text-amber-400 transition-colors"
        >
          <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            />
          </svg>
          <span>Abhilash0143</span>
        </a>
        <NuxtLink
          to="/plans"
          class="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs transition-all shadow-[0_0_20px_-4px_rgba(245,158,11,0.5)]"
        >
          Get a Quote
        </NuxtLink>
        <!-- Mobile Menu Toggle -->
        <button
          id="mobile-menu-btn"
          type="button"
          :aria-expanded="mobileMenuOpen"
          aria-label="Toggle Menu"
          class="md:hidden p-2 rounded-lg bg-zinc-900 border border-white/10 text-zinc-300 hover:text-amber-400 transition-colors"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg v-if="!mobileMenuOpen" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
          <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div
      v-show="mobileMenuOpen"
      id="mobile-nav-menu"
      class="md:hidden border-t border-white/[0.06] bg-[#0A0A0C]/98 backdrop-blur-lg px-5 py-4 space-y-1.5"
    >
      <NuxtLink
        v-for="item in navItems"
        :key="item.id"
        :to="item.to"
        :data-nav="item.id"
        :class="['nav-pill block px-4 py-2.5 rounded-xl text-sm text-zinc-300', { active: activePage === item.id }]"
        @click="mobileMenuOpen = false"
      >
        {{ item.label }}
      </NuxtLink>
      <a
        href="https://github.com/Abhilash0143"
        target="_blank"
        rel="noopener noreferrer"
        class="block px-4 py-2.5 rounded-xl text-sm font-mono text-zinc-400 hover:text-amber-400 border-t border-white/[0.06] mt-2 pt-3"
      >
        GitHub (Abhilash0143) &nearr;
      </a>
    </div>
  </header>
</template>
