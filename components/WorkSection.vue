<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import type { PageId } from './SiteHeader.vue'
import HeroBot3D from './HeroBot3D.vue'
import TechStackSection from './TechStackSection.vue'
import BusinessValueSection from './BusinessValueSection.vue'
import MobilePlanDeck from './MobilePlanDeck.vue'
import { usePlanDeckSpread } from '~/composables/usePlanDeckSpread'

export type ProjectKey = 'maruthi' | 'inventory' | 'finance' | 'ausum' | 'ecommerce'

const emit = defineEmits<{
  (e: 'navigate', pageId: PageId): void
  (e: 'openProject', key: ProjectKey): void
  (e: 'selectService', serviceName: string): void
  (e: 'choosePlan', planName: string, scopeLabel?: string): void
  (e: 'toast', message: string): void
}>()

// =========================================================================
// HERO TYPEWRITER FOCUS CYCLE
// =========================================================================
const heroFocusTitles = [
  'Commercial Websites',
  'UI/UX & Brand Systems',
  'Logo & Identity',
  'Full-Stack Web Apps',
  'Site Revamp & Care',
] as const

const typewriterIdx = ref(0)
const typedServiceText = ref<string>(heroFocusTitles[0])
let typewriterTimer: ReturnType<typeof setTimeout> | null = null

function runTypewriter() {
  let charPos = heroFocusTitles[0].length
  let deleting = true

  const tick = () => {
    const target = heroFocusTitles[typewriterIdx.value]!

    if (deleting) {
      if (charPos > 0) {
        charPos -= 1
        typedServiceText.value = target.slice(0, charPos)
        typewriterTimer = setTimeout(tick, 34)
      } else {
        deleting = false
        typewriterIdx.value = (typewriterIdx.value + 1) % heroFocusTitles.length
        typewriterTimer = setTimeout(tick, 240)
      }
    } else {
      const nextTarget = heroFocusTitles[typewriterIdx.value]!
      if (charPos < nextTarget.length) {
        charPos += 1
        typedServiceText.value = nextTarget.slice(0, charPos)
        typewriterTimer = setTimeout(tick, 68)
      } else {
        deleting = true
        typewriterTimer = setTimeout(tick, 1500)
      }
    }
  }

  typewriterTimer = setTimeout(tick, 1400)
}

onMounted(() => {
  runTypewriter()
})

onUnmounted(() => {
  if (typewriterTimer) {
    clearTimeout(typewriterTimer)
    typewriterTimer = null
  }
})

// =========================================================================
// 03 / SELECTED WORK (CLEAN STACKED SCROLL DECK)
// =========================================================================
const snapGlare = ref<{ x: number; y: number; activeKey: ProjectKey | null }>({
  x: 50,
  y: 50,
  activeKey: null,
})

function onSnapMove(e: MouseEvent, key: ProjectKey) {
  const el = e.currentTarget as HTMLElement
  const rect = el.getBoundingClientRect()
  snapGlare.value = {
    x: ((e.clientX - rect.left) / rect.width) * 100,
    y: ((e.clientY - rect.top) / rect.height) * 100,
    activeKey: key,
  }
}

function onSnapLeave() {
  snapGlare.value.activeKey = null
}

const projects: {
  key: ProjectKey
  number: string
  badge: string
  badgeClass: string
  title: string
  description: string
  repo: string
  liveUrl?: string
  liveLabel?: string
  snapshotImage?: string
  isPrivate?: boolean
  highlights?: string[]
  modules?: { name: string; detail: string }[]
  impactStats?: { value: string; label: string }[]
  tags: string[]
}[] = [
  {
    key: 'maruthi',
    number: '01',
    badge: 'Client Site • Live',
    badgeClass: 'bg-amber-500/10 border-amber-500/25 text-amber-400',
    title: 'Maruthi Homoeo Clinic & Pharmacy',
    description: 'Custom brand logo, clinic UX, local SEO schema & Cloudflare hosting.',
    repo: 'https://github.com/maruthihomoeo/Maruthi-Homoeo',
    liveUrl: 'https://maruthihomoeo.com',
    liveLabel: 'maruthihomoeo.com',
    snapshotImage: '/projects/maruthi-site.jpg',
    tags: ['Logo & Brand', 'UI/UX', 'Technical SEO', 'Cloudflare'],
  },
  {
    key: 'finance',
    number: '02',
    badge: 'FinTech Analytics',
    badgeClass: 'bg-amber-500/10 border-amber-500/25 text-amber-400',
    title: 'Executive Finance & Cash-Flow Dashboard',
    description: 'Type-safe TypeScript dashboard turning ledgers into cash-flow & KPI visuals.',
    repo: 'https://github.com/Abhilash0143/Finance-Dashboard',
    liveUrl: 'https://finance-dashboard-abhilash.vercel.app/',
    liveLabel: 'finance-dashboard-abhilash.vercel.app',
    snapshotImage: '/projects/finance-site.png',
    tags: ['TypeScript', 'Analytics', 'UI Architecture'],
  },
  {
    key: 'ecommerce',
    number: '03',
    badge: 'E-Commerce • Live',
    badgeClass: 'bg-sky-400/10 border-sky-400/25 text-sky-400',
    title: 'E-Commerce Storefront',
    description: 'Responsive store with instant category filtering and mobile cart checkout.',
    repo: 'https://github.com/Abhilash0143',
    liveUrl: 'https://e-commerce-project-abhilash.vercel.app/',
    liveLabel: 'e-commerce-project-abhilash.vercel.app',
    snapshotImage: '/projects/ecommerce-site.png',
    tags: ['E-Commerce', 'Responsive UI', 'Cart State'],
  },
  {
    key: 'ausum',
    number: '04',
    badge: 'Private Manufacturing ERP',
    badgeClass: 'bg-amber-500/10 border-amber-500/25 text-amber-400',
    title: 'Ausum — Gold Manufacturing ERP',
    description: 'Private floor ERP digitizing transfers, karigar billing & automated weight audits.',
    repo: '',
    liveLabel: 'Private Manufacturing ERP • NDA',
    snapshotImage: '/projects/ausum-site.jpg',
    isPrivate: true,
    tags: ['Manufacturing ERP', 'Audit Trail', 'RBAC'],
  },
  {
    key: 'inventory',
    number: '05',
    badge: 'Operations App • Vue',
    badgeClass: 'bg-sky-400/10 border-sky-400/25 text-sky-400',
    title: 'Inventory & Inbound Operations App',
    description: 'Reactive Vue.js stock control replacing spreadsheets with instant SKU alerts.',
    repo: 'https://github.com/Abhilash0143/Inventory-Management-System',
    highlights: [
      'Inbound shipment & batch logging',
      'Instant SKU search & low-stock alerts',
      'Keyboard-friendly warehouse flows',
    ],
    tags: ['Vue.js', 'State Mgmt', 'CRUD'],
  },
]

// =========================================================================
// 04 / UNIFIED CAPABILITIES & 5-STAGE FLOW
// =========================================================================
const hoveredProcessStep = ref<number | null>(null)

const coreCapabilities = [
  {
    code: '01',
    title: 'UI/UX & Brand Identity',
    serviceName: 'UI/UX Design',
    timeline: '3–7 Days',
    summary: 'Custom vector logos, design systems, and clear interactive Figma flows.',
  },
  {
    code: '02',
    title: 'Commercial Websites',
    serviceName: 'Website Design',
    timeline: '5–10 Days',
    summary: 'Mobile-first conversion websites engineered for Google SEO and speed.',
  },
  {
    code: '03',
    title: 'Web Apps & E-Commerce',
    serviceName: 'Website & App Development',
    timeline: '1–3 Weeks',
    summary: 'Full-stack React, Vue/Nuxt & Postgres storefronts, dashboards, and ERPs.',
  },
  {
    code: '04',
    title: 'Revamp & Ongoing Care',
    serviceName: 'Website Revamp & Care',
    timeline: '2–5 Days',
    summary: 'Refresh dated pages, swap content cleanly, and fix mobile speed bugs.',
  },
] as const

const processSteps = [
  { step: '01', phase: 'Discovery', duration: 'Day 1–2', summary: 'Align goals & sitemap' },
  { step: '02', phase: 'Design', duration: 'Day 3–6', summary: 'Brand & Figma screens' },
  { step: '03', phase: 'Build', duration: 'Day 7–14', summary: 'Clean code & staging' },
  { step: '04', phase: 'SEO & QA', duration: 'Day 15–17', summary: 'Schema SEO & speed checks' },
  { step: '05', phase: 'Launch', duration: 'Live+', summary: 'Domain, SSL & support' },
] as const

// =========================================================================
// 05 / PLANS DECK SPREAD
// =========================================================================
const includeHandoverMaintenance = ref(false)
const homePlansGridRef = ref<HTMLElement | null>(null)
const { leftCardStyle, centerCardStyle, rightCardStyle, wingsHidden } = usePlanDeckSpread(homePlansGridRef)
</script>

<template>
  <div id="page-work" class="page-view">
    <!-- =================================================================== -->
    <!-- HERO SECTION (CLEAN EDITORIAL + 3D STUDIO COMPANION)                -->
    <!-- =================================================================== -->
    <section id="hero" class="relative pt-5 pb-12 sm:pt-14 sm:pb-20 xl:py-20 2xl:py-24 border-b border-white/[0.06]">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 xl:gap-16 items-center">
        <!-- Headline + Typewriter Focus + CTAs -->
        <div class="lg:col-span-6 order-2 lg:order-1 space-y-5 sm:space-y-6 xl:space-y-7">
          <div class="inline-flex items-center gap-2.5 font-mono text-xs text-zinc-400">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>Bengaluru, IN &bull; Open for client projects &amp; engineering roles</span>
          </div>

          <h1 class="font-display text-3xl sm:text-5xl lg:text-[3.4rem] xl:text-[4.15rem] 2xl:text-[4.65rem] font-bold tracking-tight text-alabaster leading-[1.06]">
            I design interfaces, logos, and
            <span class="text-amber-400">fast web software.</span>
          </h1>

          <!-- Interactive Focus Switcher (Typewriter Cycle) -->
          <div>
            <button
              type="button"
              class="group inline-flex items-center gap-3 text-left font-mono text-sm sm:text-lg text-zinc-200 hover:text-amber-300 transition-colors cursor-pointer"
              @click="emit('navigate', 'services')"
            >
              <span class="text-[11px] uppercase tracking-widest text-zinc-500 font-semibold">Focus</span>
              <span class="text-amber-400">/</span>
              <span class="min-h-[1.75rem] flex items-center">
                <span>{{ typedServiceText }}</span>
                <span class="inline-block w-[2px] h-5 bg-amber-400 ml-1 animate-pulse"></span>
              </span>
            </button>
          </div>

          <!-- Primary & Secondary CTAs -->
          <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
            <NuxtLink
              to="/contact"
              class="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm transition-colors"
            >
              <span>Build Your Website</span>
              <span class="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </NuxtLink>

            <a
              href="#work-showcase"
              class="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 text-alabaster border border-white/10 font-medium text-sm transition-colors"
            >
              <span>Selected Work</span>
            </a>
          </div>
        </div>

        <!-- Interactive 3D Companion Robot -->
        <div class="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end">
          <ClientOnly>
            <HeroBot3D />
            <template #fallback>
              <div
                class="relative w-full max-w-[440px] sm:max-w-[520px] xl:max-w-[600px] 2xl:max-w-[660px] h-[350px] sm:h-[430px] xl:h-[500px] 2xl:h-[550px] mx-auto flex flex-col items-center justify-center select-none"
                aria-label="Loading 3D studio companion"
              >
                <div
                  class="pointer-events-none absolute inset-10 rounded-full blur-3xl opacity-70"
                  style="background: radial-gradient(circle, rgba(245, 158, 11, 0.14), transparent 70%)"
                  aria-hidden="true"
                ></div>
                <div class="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center">
                  <div class="absolute inset-0 rounded-full border border-amber-500/20 border-t-amber-400 animate-spin" style="animation-duration: 2.4s"></div>
                  <div class="absolute inset-3 rounded-full border border-zinc-700/60 border-b-amber-500/70 animate-spin" style="animation-duration: 3.6s; animation-direction: reverse"></div>
                  <div class="relative flex flex-col items-center animate-pulse">
                    <span class="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_10px_#f59e0b]"></span>
                    <span class="w-0.5 h-2.5 bg-zinc-500"></span>
                    <div class="w-16 h-11 rounded-2xl bg-zinc-900/95 border border-amber-500/40 shadow-[0_0_24px_rgba(245,158,11,0.18)] flex items-center justify-center gap-3">
                      <span class="w-2.5 h-3 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]"></span>
                      <span class="w-2.5 h-3 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]"></span>
                    </div>
                  </div>
                </div>
                <span class="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                  Booting 3D Companion<span class="text-amber-400 animate-pulse">...</span>
                </span>
              </div>
            </template>
          </ClientOnly>
        </div>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- 01 / CORE TOOLKIT CONSTELLATION                                     -->
    <!-- =================================================================== -->
    <TechStackSection />

    <!-- =================================================================== -->
    <!-- 02 / SELECTED WORK (CLEAN STACKED SCROLL DECK)                      -->
    <!-- =================================================================== -->
    <section id="work-showcase" class="py-12 sm:py-16 border-b border-white/[0.06]">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7 sm:mb-10">
        <div>
          <span class="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block mb-1.5">02 / Selected Work</span>
          <h2 class="font-display text-2xl sm:text-4xl font-bold tracking-tight text-alabaster">Shipped Products</h2>
        </div>
        <span class="font-mono text-xs text-zinc-500">Click any preview to inspect the case study</span>
      </div>

      <!-- Stacked Scroll Deck (Sticky Layered Cards across Mobile, Tablet & Desktop) -->
      <div class="relative space-y-5 sm:space-y-9 pb-4">
        <article
          v-for="(project, pIdx) in projects"
          :key="project.key"
          :style="{
            '--stack-idx': pIdx,
            zIndex: pIdx + 1,
          }"
          class="sticky top-[calc(4.6rem+var(--stack-idx)*0.5rem)] sm:top-[calc(5.25rem+var(--stack-idx)*0.8rem)] rounded-3xl bg-[#0F0F15] border border-white/[0.11] hover:border-amber-500/35 p-4 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 items-center shadow-[0_-18px_42px_-12px_rgba(0,0,0,0.94),0_18px_36px_-16px_rgba(0,0,0,0.85)] transition-colors duration-300"
        >
          <!-- Details Column (Alternates Left / Right on Desktop) -->
          <div
            :class="[
              'lg:col-span-5 flex flex-col justify-between space-y-3 sm:space-y-4',
              pIdx % 2 === 1 ? 'lg:order-2' : 'lg:order-1',
            ]"
          >
            <div class="space-y-2 sm:space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span :class="['px-2.5 py-0.5 sm:py-1 rounded-md border font-mono text-[10px] sm:text-[11px]', project.badgeClass]">
                  {{ project.badge }}
                </span>
                <span class="font-mono text-xs text-zinc-500">{{ project.number }}</span>
              </div>

              <h3 class="font-display text-xl sm:text-2xl font-semibold text-alabaster leading-snug line-clamp-2 min-h-[3.2rem] sm:min-h-[3.85rem]">
                {{ project.title }}
              </h3>

              <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-2 min-h-[2.25rem] sm:min-h-[2.75rem]">
                {{ project.description }}
              </p>
            </div>

            <!-- Clean Monospace Metadata Line (No Pill Clutter) -->
            <div class="font-mono text-[11px] text-zinc-500 truncate">
              {{ project.tags.join(' · ') }}
            </div>

            <div class="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                class="font-mono text-xs text-amber-400 hover:underline cursor-pointer"
                @click="emit('openProject', project.key)"
              >
                View Case Study &rarr;
              </button>

              <div class="flex items-center gap-3 font-mono text-xs">
                <a
                  v-if="project.repo"
                  :href="project.repo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-zinc-400 hover:text-white"
                >
                  GitHub &nearr;
                </a>
                <span v-else-if="project.isPrivate" class="text-zinc-500">Private App</span>
              </div>
            </div>
          </div>

          <!-- Preview Column (Alternates Right / Left on Desktop — Uniform Dimensions Across All 5 Cards) -->
          <div
            :class="[
              'lg:col-span-7 rounded-2xl bg-[#08080A] border border-white/10 overflow-hidden',
              pIdx % 2 === 1 ? 'lg:order-1' : 'lg:order-2',
            ]"
          >
            <!-- Uniform Top Chrome Bar -->
            <div class="h-9 sm:h-10 px-3 sm:px-4 bg-zinc-950 border-b border-white/[0.07] flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 font-mono text-[11px] sm:text-xs text-zinc-300 min-w-0">
                <span
                  class="w-2 h-2 rounded-full shrink-0"
                  :class="project.isPrivate ? 'bg-amber-400' : 'bg-emerald-400'"
                ></span>
                <span class="truncate">
                  {{ project.liveLabel || `${project.title}` }}
                </span>
              </div>
              <a
                v-if="project.liveUrl"
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-white/[0.06] font-mono text-[10px] text-zinc-200 hover:text-amber-400 transition-colors shrink-0"
              >
                Visit Live &nearr;
              </a>
              <span
                v-else-if="project.isPrivate"
                class="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-amber-500/10 border border-amber-500/20 font-mono text-[10px] text-amber-300 shrink-0"
              >
                NDA Protected
              </span>
              <a
                v-else-if="project.repo"
                :href="project.repo"
                target="_blank"
                rel="noopener noreferrer"
                class="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-white/[0.06] font-mono text-[10px] text-zinc-200 hover:text-amber-400 transition-colors shrink-0"
              >
                GitHub &nearr;
              </a>
            </div>

            <!-- MODE A: Interactive Snapshot Preview Card -->
            <template v-if="project.snapshotImage">
              <div
                role="button"
                tabindex="0"
                class="group relative w-full h-[185px] sm:h-auto sm:aspect-[16/10] bg-[#0B0B0F] overflow-hidden cursor-pointer select-none"
                @mousemove="(e) => onSnapMove(e, project.key)"
                @mouseleave="onSnapLeave"
                @click="emit('openProject', project.key)"
                @keydown.enter.space.prevent="emit('openProject', project.key)"
              >
                <img
                  :src="project.snapshotImage"
                  :alt="`${project.title} preview snapshot`"
                  class="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                />

                <div
                  class="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  :style="{
                    opacity: snapGlare.activeKey === project.key ? 1 : 0,
                    background: `radial-gradient(360px circle at ${snapGlare.x}% ${snapGlare.y}%, rgba(245, 158, 11, 0.14), transparent 60%)`,
                  }"
                ></div>

                <div
                  class="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 sm:p-5 bg-gradient-to-t from-[#08080A]/95 via-[#08080A]/65 to-transparent flex items-center justify-between gap-3 sm:opacity-0 sm:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                >
                  <span class="font-mono text-[11px] sm:text-xs text-amber-300 font-semibold">Open case study &rarr;</span>
                  <span class="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-zinc-900/90 border border-white/10 font-mono text-[10px] text-zinc-200">
                    Case Study
                  </span>
                </div>
              </div>
            </template>

            <!-- MODE B: Clean Architecture Stage Matching Exact Card Dimensions -->
            <template v-else-if="project.highlights">
              <div
                role="button"
                tabindex="0"
                class="group relative w-full h-[185px] sm:h-auto sm:aspect-[16/10] p-4 sm:p-8 flex flex-col justify-center bg-[#0B0B0F] overflow-hidden cursor-pointer select-none"
                @mousemove="(e) => onSnapMove(e, project.key)"
                @mouseleave="onSnapLeave"
                @click="emit('openProject', project.key)"
                @keydown.enter.space.prevent="emit('openProject', project.key)"
              >
                <div
                  class="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  :style="{
                    opacity: snapGlare.activeKey === project.key ? 1 : 0,
                    background: `radial-gradient(360px circle at ${snapGlare.x}% ${snapGlare.y}%, rgba(56, 189, 248, 0.12), transparent 60%)`,
                  }"
                ></div>

                <div class="relative z-10 space-y-2.5 sm:space-y-4">
                  <div class="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-500">
                    Key Engineering Highlights
                  </div>
                  <ul class="space-y-1.5 sm:space-y-3 text-xs sm:text-sm text-zinc-300">
                    <li v-for="item in project.highlights" :key="item" class="flex items-start gap-2.5">
                      <span class="text-amber-400 mt-0.5">&#10003;</span>
                      <span>{{ item }}</span>
                    </li>
                  </ul>
                </div>

                <div
                  class="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 sm:p-5 bg-gradient-to-t from-[#08080A]/95 via-[#08080A]/65 to-transparent flex items-center justify-between gap-3 sm:opacity-0 sm:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                >
                  <span class="font-mono text-[11px] sm:text-xs text-amber-300 font-semibold">Open case study &rarr;</span>
                  <span class="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-zinc-900/90 border border-white/10 font-mono text-[10px] text-zinc-200">
                    Case Study
                  </span>
                </div>
              </div>
            </template>
          </div>
        </article>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- 03 / UNIFIED CAPABILITIES & DELIVERY FLOW (CALM ARCHITECTURAL GRID) -->
    <!-- =================================================================== -->
    <section id="home-capabilities" class="py-12 sm:py-16 border-b border-white/[0.06] space-y-8 sm:space-y-10">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div class="space-y-1.5">
          <span class="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block">03 / Services &amp; Process</span>
          <h2 class="font-display text-2xl sm:text-4xl font-bold tracking-tight text-alabaster">
            Design, code, and launch under one roof.
          </h2>
        </div>

        <button
          type="button"
          class="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 font-mono text-xs text-zinc-200 hover:text-amber-400 transition-colors cursor-pointer"
          @click="emit('navigate', 'services')"
        >
          <span>Explore All Services</span>
          <span>&rarr;</span>
        </button>
      </div>

      <!-- Hairline 2x2 Capability Grid (No Heavy Accordions) -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/[0.08] rounded-2xl overflow-hidden border border-white/[0.08]">
        <div
          v-for="cap in coreCapabilities"
          :key="cap.code"
          class="group bg-[#0B0B10] hover:bg-[#111119] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors"
        >
          <div class="space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-xs text-amber-400 font-semibold">{{ cap.code }}</span>
              <span class="font-mono text-[11px] text-zinc-500">{{ cap.timeline }}</span>
            </div>
            <h3 class="font-display text-lg sm:text-xl font-bold text-alabaster group-hover:text-amber-300 transition-colors">
              {{ cap.title }}
            </h3>
            <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              {{ cap.summary }}
            </p>
          </div>

          <button
            type="button"
            class="self-start font-mono text-xs text-zinc-300 group-hover:text-amber-400 transition-colors cursor-pointer inline-flex items-center gap-1.5"
            @click="emit('selectService', cap.serviceName)"
          >
            <span>Request quote</span>
            <span class="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
          </button>
        </div>
      </div>

      <!-- Streamlined 5-Step Delivery Track -->
      <div class="pt-2 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">How Projects Ship</span>
          <span class="font-mono text-xs text-amber-400">2–3 weeks end-to-end</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-5 gap-4 sm:gap-3 border-l sm:border-l-0 border-white/10 pl-5 sm:pl-0">
          <div
            v-for="(item, idx) in processSteps"
            :key="item.step"
            class="relative group"
            @mouseenter="hoveredProcessStep = idx"
            @mouseleave="hoveredProcessStep = null"
          >
            <div class="relative flex items-center mb-2.5">
              <div
                :class="[
                  'w-7 h-7 rounded-full border font-mono text-[11px] font-bold flex items-center justify-center transition-all -ml-[34px] sm:ml-0 relative z-10 shrink-0',
                  hoveredProcessStep === idx
                    ? 'bg-amber-500 border-amber-300 text-zinc-950 scale-110 shadow-[0_0_16px_rgba(245,158,11,0.45)]'
                    : 'bg-[#0C0C10] border-white/20 text-amber-400',
                ]"
              >
                {{ item.step }}
              </div>
              <div
                v-if="idx < processSteps.length - 1"
                class="hidden sm:block absolute top-1/2 -translate-y-1/2 left-9 -right-1 h-[1px] bg-gradient-to-r from-amber-500/35 to-white/10"
                aria-hidden="true"
              ></div>
            </div>

            <div class="space-y-0.5">
              <div class="flex items-center gap-2">
                <h4 class="font-display text-sm sm:text-base font-bold text-alabaster">{{ item.phase }}</h4>
                <span class="font-mono text-[10px] text-zinc-500">{{ item.duration }}</span>
              </div>
              <p class="text-xs text-zinc-400">{{ item.summary }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- 04 / WHY A COMMERCIAL WEBSITE MATTERS FOR YOUR BUSINESS             -->
    <!-- =================================================================== -->
    <BusinessValueSection @cta="emit('navigate', 'contact')" />

    <!-- =================================================================== -->
    <!-- 05 / PLANS (STREAMLINED 3-TIER DECK + COMPACT CUSTOM BAR)           -->
    <!-- =================================================================== -->
    <section id="home-plans" class="py-12 sm:py-16">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7 sm:mb-9">
        <div>
          <span class="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block mb-1.5">05 / Plans</span>
          <h2 class="font-display text-2xl sm:text-4xl font-bold tracking-tight text-alabaster">
            Pick a plan to get started.
          </h2>
        </div>

        <div class="flex items-center gap-3 lg:self-end">
          <button
            type="button"
            class="px-4 py-2 rounded-xl sm:rounded-full bg-zinc-900/90 hover:bg-zinc-800 border border-white/10 font-mono text-xs text-zinc-300 hover:text-amber-400 transition-colors cursor-pointer text-center"
            @click="emit('navigate', 'compare')"
          >
            Compare Plans &rarr;
          </button>
        </div>
      </div>

      <!-- MOBILE VIEW (< lg): Compact Unified 5-Plan Segmented Deck -->
      <MobilePlanDeck @choose-plan="(name, scope) => emit('choosePlan', name, scope)" />

      <!-- DESKTOP VIEW (lg+): Clean 3-Card Deck Spread -->
      <div ref="homePlansGridRef" class="hidden lg:grid grid-cols-12 gap-6 mb-6 items-stretch relative">
        <!-- LaunchPad -->
        <div
          :style="leftCardStyle"
          :class="[
            'col-span-4 rounded-3xl bg-[#101015] border border-white/10 p-7 flex flex-col justify-between transition-colors hover:border-white/25 relative z-10 will-change-transform',
            { 'pointer-events-none': wingsHidden },
          ]"
        >
          <div>
            <span class="inline-block font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-md bg-zinc-800/90 text-zinc-300 border border-white/10 mb-4">
              Template-Style Build
            </span>
            <h3 class="font-display text-2xl font-bold text-alabaster mb-1.5">LaunchPad</h3>
            <p class="text-sm text-zinc-400 leading-relaxed mb-5">
              Clean structured site launched fast with managed hosting &amp; routine care.
            </p>

            <ul class="space-y-2.5 text-sm text-zinc-300 border-t border-white/[0.07] pt-5 mb-7">
              <li class="flex items-center gap-2"><span class="text-amber-400">&#10003;</span> Template-style responsive build</li>
              <li class="flex items-center gap-2"><span class="text-amber-400">&#10003;</span> Managed hosting, SSL &amp; routine care</li>
              <li class="flex items-center gap-2"><span class="text-amber-400">&#10003;</span> Foundational on-page SEO setup</li>
            </ul>
          </div>

          <button
            type="button"
            class="w-full py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/15 text-alabaster font-semibold text-sm transition-colors cursor-pointer"
            @click="emit('choosePlan', 'LaunchPad', 'Template-Style Managed Website')"
          >
            Quote LaunchPad &rarr;
          </button>
        </div>

        <!-- Growth Engine (Anchor Center Card) -->
        <div
          :style="centerCardStyle"
          class="col-span-4 rounded-3xl bg-gradient-to-b from-[#291C0B] via-[#15110B] to-[#0B0B0F] border border-amber-500/60 p-7 flex flex-col justify-between relative z-20 shadow-[0_0_45px_rgba(245,158,11,0.16)] will-change-transform"
        >
          <div class="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-amber-500 text-zinc-950 font-mono text-[10px] font-bold tracking-wider uppercase">
            Most Requested
          </div>

          <div>
            <span class="inline-block font-mono text-[11px] uppercase tracking-widest text-amber-400 font-semibold mt-1 mb-4">
              Custom Brand + Full Care
            </span>
            <h3 class="font-display text-2xl font-bold text-alabaster mb-1.5">Growth Engine</h3>
            <p class="text-sm text-zinc-300 leading-relaxed mb-5">
              Custom logo, original UI/UX, strong schema SEO &amp; priority monthly care.
            </p>

            <ul class="space-y-2.5 text-sm text-zinc-200 border-t border-amber-500/20 pt-5 mb-7">
              <li class="flex items-center gap-2"><span class="text-amber-400">&#10003;</span> Custom logo &amp; original Figma UI/UX</li>
              <li class="flex items-center gap-2"><span class="text-amber-400">&#10003;</span> Deep schema SEO, speed &amp; analytics</li>
              <li class="flex items-center gap-2"><span class="text-amber-400">&#10003;</span> Priority design &amp; content updates</li>
            </ul>
          </div>

          <button
            type="button"
            class="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm transition-colors cursor-pointer"
            @click="emit('choosePlan', 'Growth Engine', 'Custom Brand, UI/UX, Deep SEO & Full Care')"
          >
            Quote Growth Engine &rarr;
          </button>
        </div>

        <!-- Sovereign Build -->
        <div
          :style="rightCardStyle"
          :class="[
            'col-span-4 rounded-3xl bg-gradient-to-br from-[#0F1D2C] via-[#0C1017] to-[#0A0A0D] border border-sky-400/35 p-7 flex flex-col justify-between transition-colors hover:border-sky-400/55 relative z-10 will-change-transform',
            { 'pointer-events-none': wingsHidden },
          ]"
        >
          <div>
            <span class="inline-block font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-md bg-sky-500/10 text-sky-300 border border-sky-400/25 mb-4">
              100% Ownership
            </span>
            <h3 class="font-display text-2xl font-bold text-alabaster mb-1.5">Sovereign Build</h3>
            <p class="text-sm text-zinc-400 leading-relaxed mb-4">
              Custom brand, UI/UX &amp; production code transferred with zero lock-in.
            </p>

            <button
              type="button"
              class="mb-4 w-full text-left px-3.5 py-2 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-2"
              :class="
                includeHandoverMaintenance
                  ? 'bg-sky-500/15 border-sky-400/50 text-sky-200'
                  : 'bg-white/[0.02] border-white/10 text-zinc-400 hover:text-sky-300'
              "
              @click="includeHandoverMaintenance = !includeHandoverMaintenance"
            >
              <span class="font-mono text-[11px]">
                {{ includeHandoverMaintenance ? '✓ Care Lite add-on included' : '+ Add Care Lite (Upkeep)' }}
              </span>
              <span class="font-mono text-[10px] uppercase opacity-75">Optional</span>
            </button>

            <ul class="space-y-2 text-sm text-zinc-300 border-t border-white/[0.07] pt-4 mb-7">
              <li class="flex items-center gap-2"><span class="text-sky-400">&#10003;</span> Full Git repo &amp; Figma handover</li>
              <li class="flex items-center gap-2"><span class="text-sky-400">&#10003;</span> Client-owned hosting &amp; domain</li>
              <li class="flex items-center gap-2"><span class="text-sky-400">&#10003;</span> Launch SEO &amp; documentation</li>
            </ul>
          </div>

          <button
            type="button"
            class="w-full py-3 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/40 text-sky-200 font-semibold text-sm transition-colors cursor-pointer"
            @click="
              emit(
                'choosePlan',
                includeHandoverMaintenance ? 'Sovereign Build + Care Lite' : 'Sovereign Build',
                includeHandoverMaintenance ? 'Custom Build, Handover + Care Lite' : 'Custom Build & Full Code Handover',
              )
            "
          >
            {{ includeHandoverMaintenance ? 'Quote Sovereign + Care Lite →' : 'Quote Sovereign Build →' }}
          </button>
        </div>
      </div>

      <!-- Desktop Only Clean Secondary Options Bar (Replaces 2 Giant Extra Cards) -->
      <div class="hidden lg:flex items-center justify-between gap-6 rounded-2xl bg-[#0E0E14] border border-white/[0.08] px-6 py-4">
        <div class="space-y-0.5">
          <div class="font-display text-base font-semibold text-alabaster">
            Need a website revamp or custom e-commerce / ERP app?
          </div>
          <p class="font-mono text-xs text-zinc-400">
            Update an existing site cleanly or scope bespoke storefronts, checkouts, and dashboards.
          </p>
        </div>

        <div class="flex items-center gap-3 shrink-0">
          <button
            type="button"
            class="px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-emerald-200 font-mono text-xs transition-colors cursor-pointer"
            @click="emit('choosePlan', 'Revamp & Updates', 'Existing Site Redesign & Content Updates')"
          >
            Revamp Existing Site
          </button>
          <button
            type="button"
            class="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-200 font-mono text-xs transition-colors cursor-pointer"
            @click="emit('choosePlan', 'Bespoke Commerce & Apps', 'Custom Storefront, ERP or Web App')"
          >
            Scope Custom App
          </button>
          <button
            type="button"
            class="px-3 py-2 font-mono text-xs text-amber-400 hover:underline cursor-pointer"
            @click="emit('navigate', 'plans')"
          >
            All 5 Plans &rarr;
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
