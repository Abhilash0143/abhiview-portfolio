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
        <!-- Mobile Menu Toggle: Staggered Kinetic Bars -> Diamond-Core X -->
        <button
          id="mobile-menu-btn"
          type="button"
          :aria-expanded="mobileMenuOpen"
          aria-label="Toggle Menu"
          :class="[
            'group md:hidden relative w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-300 cursor-pointer',
            mobileMenuOpen
              ? 'bg-amber-500/12 border-amber-400/50 shadow-[0_0_20px_-4px_rgba(245,158,11,0.45)]'
              : 'bg-zinc-900/95 border-white/10 hover:border-amber-500/40',
          ]"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <span class="relative w-5 h-4 block" aria-hidden="true">
            <!-- Line 1: Short, Left-Aligned -> Spirals into Blade A -->
            <span
              :class="[
                'ham-line ham-top',
                mobileMenuOpen ? 'is-open' : '',
              ]"
            ></span>

            <!-- Line 2: Full Width -> Morphs into Glowing Amber Core Diamond -->
            <span
              :class="[
                'ham-line ham-mid',
                mobileMenuOpen ? 'is-open' : '',
              ]"
            ></span>

            <!-- Line 3: Short, Right-Aligned -> Spirals into Blade B -->
            <span
              :class="[
                'ham-line ham-bot',
                mobileMenuOpen ? 'is-open' : '',
              ]"
            ></span>
          </span>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-show="mobileMenuOpen"
        id="mobile-nav-menu"
        class="md:hidden border-t border-white/[0.06] bg-[#0A0A0C]/98 backdrop-blur-lg px-5 py-4 space-y-1.5"
      >
        <NuxtLink
          v-for="(item, idx) in navItems"
          :key="item.id"
          :to="item.to"
          :data-nav="item.id"
          :style="mobileMenuOpen ? { transitionDelay: `${idx * 35}ms` } : undefined"
          :class="[
            'nav-pill block px-4 py-2.5 rounded-xl text-sm text-zinc-300 transition-all',
            { active: activePage === item.id },
          ]"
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
    </Transition>
  </header>
</template>

<style scoped>
.ham-line {
  position: absolute;
  height: 2px;
  border-radius: 9999px;
  transition:
    top 0.42s cubic-bezier(0.68, -0.55, 0.265, 1.55),
    bottom 0.42s cubic-bezier(0.68, -0.55, 0.265, 1.55),
    left 0.36s cubic-bezier(0.68, -0.55, 0.265, 1.55),
    right 0.36s cubic-bezier(0.68, -0.55, 0.265, 1.55),
    width 0.38s cubic-bezier(0.68, -0.55, 0.265, 1.55),
    height 0.36s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.48s cubic-bezier(0.68, -0.55, 0.265, 1.55),
    background-color 0.28s ease,
    box-shadow 0.28s ease;
}

/* 1st line: short, left-aligned */
.ham-top {
  top: 0;
  left: 0;
  width: 56%;
  background-color: #f59e0b;
}

.group:hover .ham-top:not(.is-open) {
  width: 72%;
}

.ham-top.is-open {
  top: 7px;
  width: 100%;
  background-color: #f8fafc;
  transform: rotate(135deg);
}

/* 2nd line: full width -> morphs into glowing center pivot diamond */
.ham-mid {
  top: 7px;
  left: 0;
  width: 100%;
  background-color: #f8fafc;
}

.ham-mid.is-open {
  top: 5px;
  left: 7px;
  width: 6px;
  height: 6px;
  border-radius: 2px;
  background-color: #fbbf24;
  box-shadow: 0 0 10px rgba(245, 158, 11, 0.9);
  transform: rotate(225deg) scale(1);
}

/* 3rd line: short, right-aligned */
.ham-bot {
  bottom: 0;
  right: 0;
  width: 56%;
  background-color: #f59e0b;
}

.group:hover .ham-bot:not(.is-open) {
  width: 72%;
}

.ham-bot.is-open {
  bottom: 7px;
  width: 100%;
  background-color: #f8fafc;
  transform: rotate(-135deg);
}
</style>
