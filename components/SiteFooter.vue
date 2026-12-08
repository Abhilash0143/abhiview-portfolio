<script setup lang="ts">
import type { PageId } from './SiteHeader.vue'

const footerLinks: { id: PageId; label: string; to: string }[] = [
  { id: 'work', label: 'Home', to: '/' },
  { id: 'about', label: 'About', to: '/about' },
  { id: 'services', label: 'Services', to: '/services' },
  { id: 'plans', label: 'Plans', to: '/plans' },
  { id: 'compare', label: 'Compare', to: '/compare' },
  { id: 'contact', label: 'Contact', to: '/contact' },
]
</script>

<template>
  <footer class="relative z-10 border-t border-white/[0.07] bg-[#08080A]/90 backdrop-blur-md mt-8">
    <div class="w-full max-w-[78rem] mx-auto px-5 sm:pl-8 sm:pr-24 xl:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/[0.06] items-start">
        <!-- Column 1: Brand & Bio -->
        <div class="md:col-span-5 space-y-4">
          <NuxtLink to="/" class="inline-flex flex-col items-start gap-2 group">
            <img
              src="/logos/abhiview-logo.png"
              alt="abhiview — Abhilash S."
              class="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span class="font-mono text-[11px] text-zinc-400">Abhilash S. &bull; Full-Stack Engineer &amp; UI/UX Designer</span>
          </NuxtLink>

          <p class="text-sm text-zinc-400 leading-relaxed max-w-sm">
            Designing and building fast websites, brand identities, and web software from first sketch to live launch.
          </p>

          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-amber-500/25 font-mono text-[11px] text-amber-400">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
            <span>Bengaluru, IN &bull; Working Globally</span>
          </div>
        </div>

        <!-- Column 2: Social & Contact Logos -->
        <div class="md:col-span-4 space-y-4">
          <span class="font-mono text-[11px] uppercase tracking-wider text-zinc-500 block">Connect</span>

          <div class="flex flex-wrap items-center gap-3">
            <!-- Mail -->
            <a
              href="mailto:abhilashmoksha@gmail.com"
              aria-label="Email abhilashmoksha@gmail.com"
              title="abhilashmoksha@gmail.com"
              class="w-11 h-11 rounded-xl bg-zinc-900/90 border border-white/[0.08] hover:border-amber-500/50 hover:bg-amber-500/10 text-zinc-300 hover:text-amber-400 flex items-center justify-center transition-all hover:-translate-y-0.5"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.8"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </a>

            <!-- Phone -->
            <a
              href="tel:+918217846434"
              aria-label="Call +91 82178 46434"
              title="+91 82178 46434"
              class="w-11 h-11 rounded-xl bg-zinc-900/90 border border-white/[0.08] hover:border-emerald-400/50 hover:bg-emerald-400/10 text-zinc-300 hover:text-emerald-400 flex items-center justify-center transition-all hover:-translate-y-0.5"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.8"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </a>

            <!-- LinkedIn -->
            <a
              href="https://www.linkedin.com/in/abhilash-s-b742b4189"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              class="w-11 h-11 rounded-xl bg-zinc-900/90 border border-white/[0.08] hover:border-sky-400/50 hover:bg-sky-400/10 text-zinc-300 hover:text-sky-400 flex items-center justify-center transition-all hover:-translate-y-0.5"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
                />
              </svg>
            </a>

            <!-- Instagram -->
            <a
              href="https://www.instagram.com/1_as_4unique_3/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram (@1_as_4unique_3)"
              class="w-11 h-11 rounded-xl bg-zinc-900/90 border border-white/[0.08] hover:border-pink-400/50 hover:bg-pink-400/10 text-zinc-300 hover:text-pink-400 flex items-center justify-center transition-all hover:-translate-y-0.5"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke-width="1.8" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" stroke-width="1.8" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke-width="2" stroke-linecap="round" />
              </svg>
            </a>

            <!-- GitHub -->
            <a
              href="https://github.com/Abhilash0143"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub (Abhilash0143)"
              class="w-11 h-11 rounded-xl bg-zinc-900/90 border border-white/[0.08] hover:border-white/40 hover:bg-white/10 text-zinc-300 hover:text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </a>
          </div>
        </div>

        <!-- Column 3: Navigation -->
        <div class="md:col-span-3 space-y-4">
          <span class="font-mono text-[11px] uppercase tracking-wider text-zinc-500 block">Navigation</span>
          <ul class="space-y-2.5 text-sm">
            <li v-for="link in footerLinks" :key="link.id">
              <NuxtLink
                :to="link.to"
                class="font-mono text-xs text-zinc-400 hover:text-amber-400 transition-colors inline-flex items-center gap-1.5"
              >
                <span>&rarr;</span>
                <span>{{ link.label }}</span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Copyright Bar -->
      <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
        <div>&copy; 2026 Abhilash S. &bull; Designed &amp; built in Bengaluru, IN</div>
        <div>UI/UX &bull; Brand &bull; Full-Stack</div>
      </div>
    </div>
  </footer>
</template>
