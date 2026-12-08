<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import type { PageId } from './SiteHeader.vue'
import HeroBot3D from './HeroBot3D.vue'
import TechStackSection from './TechStackSection.vue'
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
// 1. SERVICES INDEX STATE
// =========================================================================
const activeServiceIdx = ref<number | null>(0)

function toggleServiceRow(idx: number) {
  activeServiceIdx.value = activeServiceIdx.value === idx ? null : idx
}

const offeredServices = [
  {
    id: 'uiux',
    code: '01',
    title: 'UI/UX Design',
    description:
      'User journey mapping, clean wireframes, and interactive Figma prototypes so the flow feels effortless before development starts.',
    deliverables: ['User flows & wireframes', 'Interactive Figma prototypes', 'Component & design system', 'Mobile-first layouts'],
    timeline: '4–7 Days',
  },
  {
    id: 'logo',
    code: '02',
    title: 'Logo & Brand Identity',
    description:
      'Custom vector logo marks, color systems, and typography built in Photoshop, Canva, and Illustrator.',
    deliverables: ['Original vector logo concepts', 'Color & font system', 'Favicon & social media kit', 'Brand usage guide'],
    timeline: '3–5 Days',
  },
  {
    id: 'design',
    code: '03',
    title: 'Website Design',
    description:
      'Clear, responsive page layouts with intentional motion and direct paths for visitors to contact or buy.',
    deliverables: ['Custom landing & subpages', 'Interactive hover & scroll motion', 'Dark or light visual theme', 'Accessibility contrast pass'],
    timeline: '5–8 Days',
  },
  {
    id: 'dev',
    code: '04',
    title: 'Website & App Development',
    description:
      'Fast, clean React, Vue/Nuxt & ExpressJS builds paired with PostgreSQL/Supabase data layers, technical SEO, and AWS or Cloudflare hosting.',
    deliverables: ['React / Vue / Nuxt frontend', 'ExpressJS, PostgreSQL & Supabase', 'Technical SEO & Core Web Vitals', 'AWS, Cloudflare DNS & SSL'],
    timeline: '1–3 Weeks',
  },
  {
    id: 'revamp',
    code: '05',
    title: 'Website Revamp & Care',
    description:
      'Refresh outdated sites, swap copy or banners, fix responsive bugs, and keep your hosting healthy.',
    deliverables: ['UI redesign & polish', 'Content & banner updates', 'Speed & mobile bug fixes', 'Cloudflare DNS & SSL care'],
    timeline: '2–5 Days',
  },
] as const

// Hero Typewriter Effect cycling through offeredServices
const typewriterIdx = ref(0)
const typedServiceText = ref<string>(offeredServices[0].title)
let typewriterTimer: ReturnType<typeof setTimeout> | null = null

function runTypewriter() {
  let charPos = offeredServices[0].title.length
  let deleting = true

  const tick = () => {
    const target = offeredServices[typewriterIdx.value].title

    if (deleting) {
      if (charPos > 0) {
        charPos -= 1
        typedServiceText.value = target.slice(0, charPos)
        typewriterTimer = setTimeout(tick, 34)
      } else {
        deleting = false
        typewriterIdx.value = (typewriterIdx.value + 1) % offeredServices.length
        typewriterTimer = setTimeout(tick, 240)
      }
    } else {
      const nextTarget = offeredServices[typewriterIdx.value].title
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

function focusServiceFromHero(idx: number) {
  activeServiceIdx.value = idx
  if (typeof document !== 'undefined') {
    document.getElementById('home-services')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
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
// 3. PROJECT PROCESS (5-STAGE CONNECTED RAIL)
// =========================================================================
const hoveredProcessStep = ref<number | null>(null)

const processSteps = [
  {
    step: '01',
    phase: 'Discovery',
    duration: 'Day 1–2',
    summary: 'Align on goals, sitemap, and the right launch or handover plan.',
    outputs: ['Scope & Sitemap', 'Plan Selection'],
  },
  {
    step: '02',
    phase: 'Design & Logo',
    duration: 'Day 3–6',
    summary: 'Shape wireframes, brand marks, and interactive Figma previews.',
    outputs: ['Brand & Palette', 'Figma Prototype'],
  },
  {
    step: '03',
    phase: 'Development',
    duration: 'Day 7–14',
    summary: 'Build frontend, backend APIs, and responsive interactions on staging.',
    outputs: ['Frontend & API', 'Live Staging'],
  },
  {
    step: '04',
    phase: 'SEO & QA',
    duration: 'Day 15–17',
    summary: 'Tune Core Web Vitals, schema markup, and cross-device layouts.',
    outputs: ['Schema SEO', 'Speed & QA Pass'],
  },
  {
    step: '05',
    phase: 'Launch & Care',
    duration: 'Launch+',
    summary: 'Deploy domain and SSL, then hand over the repo or run ongoing care.',
    outputs: ['Domain & SSL', 'Handover / Care'],
  },
]

// =========================================================================
// 4. SELECTED WORK (1 PER ROW, CLEAN ALTERNATING PREVIEW)
// =========================================================================
const activeAusumModule = ref(0)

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
  category: 'web' | 'app' | 'erp' | 'ecommerce'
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
    category: 'web',
    number: '01',
    badge: 'Production Client Site',
    badgeClass: 'bg-amber-500/10 border-amber-500/25 text-amber-400',
    title: 'Maruthi Homoeo Clinic & Pharmacy',
    description:
      'Custom logo identity, cultural color storytelling, responsive web build, technical SEO schema, and Cloudflare DNS/email routing for a live healthcare clinic and pharmacy.',
    repo: 'https://github.com/maruthihomoeo/Maruthi-Homoeo',
    liveUrl: 'https://maruthihomoeo.com',
    liveLabel: 'maruthihomoeo.com',
    snapshotImage: '/projects/maruthi-site.jpg',
    tags: ['Logo & Brand', 'UI/UX', 'Technical SEO', 'Cloudflare DNS'],
  },
  {
    key: 'finance',
    category: 'app',
    number: '02',
    badge: 'FinTech Analytics • Live App',
    badgeClass: 'bg-amber-500/10 border-amber-500/25 text-amber-400',
    title: 'Executive Finance & Cash-Flow Dashboard',
    description:
      'Strictly typed TypeScript analytics workspace converting financial ledgers into clear cash-flow visualizations and burn metrics.',
    repo: 'https://github.com/Abhilash0143/Finance-Dashboard',
    liveUrl: 'https://finance-dashboard-abhilash.vercel.app/',
    liveLabel: 'finance-dashboard-abhilash.vercel.app',
    snapshotImage: '/projects/finance-site.png',
    tags: ['TypeScript', 'Analytics', 'UI Architecture'],
  },
  {
    key: 'ecommerce',
    category: 'ecommerce',
    number: '03',
    badge: 'E-Commerce Storefront • Live App',
    badgeClass: 'bg-sky-400/10 border-sky-400/25 text-sky-400',
    title: 'E-Commerce Storefront & Shopping Experience',
    description:
      'Responsive e-commerce store featuring product browsing, category filtering, cart management, and fast mobile checkout.',
    repo: 'https://github.com/Abhilash0143',
    liveUrl: 'https://e-commerce-project-abhilash.vercel.app/',
    liveLabel: 'e-commerce-project-abhilash.vercel.app',
    snapshotImage: '/projects/ecommerce-site.png',
    tags: ['E-Commerce', 'Responsive UI', 'Cart & Checkout'],
  },
  {
    key: 'ausum',
    category: 'erp',
    number: '04',
    badge: 'Internship • Private Manufacturing ERP',
    badgeClass: 'bg-amber-500/10 border-amber-500/25 text-amber-400',
    title: 'Ausum — Gold Manufacturing Operations Dashboard',
    description:
      'Private internal platform for a gold jewellery manufacturer digitizing floor operations, from orders and weight audits to karigar billing.',
    repo: '',
    isPrivate: true,
    impactStats: [
      { value: '30%', label: 'Production Boost' },
      { value: '20%', label: 'Fewer Errors' },
      { value: '15+', label: 'Modules' },
      { value: '0', label: 'Downtime' },
    ],
    modules: [
      { name: 'External & Store Transactions', detail: 'Order status, weight tracking, and timeline for outside clients & store.' },
      { name: 'Artisan Output Tracking', detail: 'Daily karigar production, billing, outwork assignments, and completion status.' },
      { name: 'Automated Audit Trail', detail: 'Real-time logs for material movement and weight discrepancies (-20% errors).' },
      { name: 'Delivery Date Calendar', detail: 'Promised delivery dates with overdue alerts and team workload visibility.' },
      { name: 'Stock Reports & Ledger', detail: 'Live stock reports, item-wise ledger, and bulk data import.' },
      { name: 'Teams & Access Control', detail: 'Role-based access for owners, managers, and floor staff.' },
    ],
    tags: ['Manufacturing ERP', 'Audit Trail', 'RBAC'],
  },
  {
    key: 'inventory',
    category: 'app',
    number: '05',
    badge: 'Operations App • Vue',
    badgeClass: 'bg-sky-400/10 border-sky-400/25 text-sky-400',
    title: 'Inventory & Inbound Operations System',
    description:
      'Reactive Vue.js stock control and inbound shipment tracking app replacing manual spreadsheets with SKU search and threshold alerts.',
    repo: 'https://github.com/Abhilash0143/Inventory-Management-System',
    highlights: [
      'Deterministic inbound shipment & batch logging',
      'Instant multi-field SKU filtering & low-stock flags',
      'Keyboard-friendly warehouse operator workflows',
    ],
    tags: ['Vue.js', 'State Mgmt', 'CRUD'],
  },
]

// =========================================================================
// 5. PRICING STATE
// =========================================================================
const includeHandoverMaintenance = ref(false)
const homePlansGridRef = ref<HTMLElement | null>(null)
const { leftCardStyle, centerCardStyle, rightCardStyle, wingsHidden } = usePlanDeckSpread(homePlansGridRef)
</script>

<template>
  <div id="page-work" class="page-view">
    <!-- =================================================================== -->
    <!-- HERO SECTION (EDITORIAL TYPOGRAPHY + INTERACTIVE 3D STUDIO BOT)     -->
    <!-- =================================================================== -->
    <section id="hero" class="relative pt-6 pb-14 sm:pt-16 sm:pb-24 xl:py-24 2xl:py-28 border-b border-white/[0.06]">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 xl:gap-16 items-center">
        <!-- Left Column on Desktop / Second on Mobile: Headline + Interactive Focus Selector -->
        <div class="lg:col-span-6 order-2 lg:order-1 space-y-5 sm:space-y-7 xl:space-y-8">
          <div class="inline-flex items-center gap-2.5 font-mono text-xs text-zinc-400">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>Bengaluru, IN &bull; Open for client projects &amp; engineering roles</span>
          </div>

          <h1 class="font-display text-3xl sm:text-5xl lg:text-[3.5rem] xl:text-[4.25rem] 2xl:text-[4.75rem] font-bold tracking-tight text-alabaster leading-[1.06]">
            I design interfaces, logos, and
            <span class="text-amber-400">fast web software.</span>
          </h1>

          <!-- Interactive Focus Switcher (Typewriter Cycle) -->
          <div>
            <button
              type="button"
              class="group inline-flex items-center gap-3 text-left font-mono text-base sm:text-xl text-zinc-200 hover:text-amber-300 transition-colors cursor-pointer"
              @click="focusServiceFromHero(typewriterIdx)"
            >
              <span class="text-xs uppercase tracking-widest text-zinc-500 font-semibold">Focus</span>
              <span class="text-amber-400">/</span>
              <span class="min-h-[1.75rem] flex items-center">
                <span>{{ typedServiceText }}</span>
                <span class="inline-block w-[2px] h-5 bg-amber-400 ml-1 animate-pulse"></span>
              </span>
            </button>
          </div>

          <!-- Primary & Secondary CTAs -->
          <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
            <a
              href="#home-plans"
              class="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm transition-colors"
            >
              <span>View Plans</span>
              <span class="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </a>

            <a
              href="#work-showcase"
              class="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 text-alabaster border border-white/10 font-medium text-sm transition-colors"
            >
              <span>Selected Work</span>
            </a>
          </div>
        </div>

        <!-- Right Column on Desktop / First on Mobile: Interactive 3D Companion Robot with Laptop -->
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
    <!-- CORE TOOLKIT CONSTELLATION (2ND SECTION)                             -->
    <!-- =================================================================== -->
    <TechStackSection />

    <!-- =================================================================== -->
    <!-- SELECTED WORK (1 PER ROW, CLEAN ALTERNATING PREVIEW)                -->
    <!-- =================================================================== -->
    <section id="work-showcase" class="py-20 border-b border-white/[0.06]">
      <div class="mb-10">
        <span class="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block mb-2">01 / Selected Work</span>
        <h2 class="font-display text-3xl sm:text-4xl font-bold tracking-tight text-alabaster">Shipped Products</h2>
      </div>

      <!-- Stacked Scroll Deck (Sticky Layered Cards on Desktop/Tablet, Clean Vertical Stack on Mobile) -->
      <div class="relative space-y-6 md:space-y-10 pb-4">
        <article
          v-for="(project, pIdx) in projects"
          :key="project.key"
          :style="{
            top: `${84 + pIdx * 14}px`,
            zIndex: pIdx + 1,
          }"
          class="md:sticky rounded-3xl bg-[#0F0F15] border border-white/[0.11] hover:border-amber-500/35 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_-20px_48px_-14px_rgba(0,0,0,0.92),0_20px_40px_-18px_rgba(0,0,0,0.8)] transition-colors duration-300"
        >
          <!-- Details Column (Alternates Left / Right) -->
          <div
            :class="[
              'lg:col-span-5 flex flex-col justify-between space-y-5',
              pIdx % 2 === 1 ? 'lg:order-2' : 'lg:order-1',
            ]"
          >
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2">
                <span :class="['px-2.5 py-1 rounded-md border font-mono text-[11px]', project.badgeClass]">
                  {{ project.badge }}
                </span>
                <span class="font-mono text-xs text-zinc-500">{{ project.number }}</span>
              </div>

              <h3 class="font-display text-2xl font-semibold text-alabaster">
                {{ project.title }}
              </h3>

              <p class="text-sm text-zinc-400 leading-relaxed">
                {{ project.description }}
              </p>
            </div>

            <div class="flex flex-wrap gap-1.5 font-mono text-[11px] text-zinc-400">
              <span v-for="tag in project.tags" :key="tag" class="px-2.5 py-1 rounded bg-white/[0.04]">{{ tag }}</span>
            </div>

            <div class="pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                class="font-mono text-xs text-amber-400 hover:underline cursor-pointer"
                @click="emit('openProject', project.key)"
              >
                View Case Study &amp; Process &rarr;
              </button>

              <div class="flex items-center gap-3 font-mono text-xs">
                <a
                  v-if="project.liveUrl"
                  :href="project.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-sky-400 hover:text-sky-300"
                >
                  Live &nearr;
                </a>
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

          <!-- Clean Preview Column (Alternates Right / Left) -->
          <div
            :class="[
              'lg:col-span-7 rounded-2xl bg-[#08080A] border border-white/10 overflow-hidden',
              pIdx % 2 === 1 ? 'lg:order-1' : 'lg:order-2',
            ]"
          >
            <!-- MODE A: Interactive Snapshot Preview Card -->
            <template v-if="project.snapshotImage">
              <div class="px-3.5 sm:px-4 py-2.5 bg-zinc-950 border-b border-white/[0.07] flex items-center justify-between gap-2">
                <div class="flex items-center gap-2 font-mono text-xs text-zinc-300 min-w-0">
                  <span class="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span>
                  <span class="truncate">{{ project.liveLabel }}</span>
                </div>
                <div class="flex items-center gap-1.5 font-mono text-[10px] shrink-0">
                  <a
                    v-if="project.liveUrl"
                    :href="project.liveUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="px-2.5 py-1 rounded bg-white/[0.06] text-zinc-200 hover:text-amber-400 transition-colors"
                  >
                    Visit Live &nearr;
                  </a>
                </div>
              </div>

              <!-- Interactive Hoverable Snapshot Stage -->
              <div
                role="button"
                tabindex="0"
                class="group relative w-full aspect-[16/10] min-h-[250px] max-h-[540px] bg-[#0B0B0F] overflow-hidden cursor-pointer select-none"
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

                <!-- Dynamic Mouse-Tracked Light Sheen -->
                <div
                  class="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  :style="{
                    opacity: snapGlare.activeKey === project.key ? 1 : 0,
                    background: `radial-gradient(360px circle at ${snapGlare.x}% ${snapGlare.y}%, rgba(245, 158, 11, 0.14), transparent 60%)`,
                  }"
                ></div>

                <!-- Interactive Action Bar Revealed Smoothly on Hover -->
                <div
                  class="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#08080A]/95 via-[#08080A]/65 to-transparent flex items-center justify-between gap-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                >
                  <span class="font-mono text-xs text-amber-300 font-semibold">Click to open full case study &rarr;</span>
                  <span class="px-2.5 py-1 rounded-md bg-zinc-900/90 border border-white/10 font-mono text-[10px] text-zinc-200">
                    Case Study
                  </span>
                </div>
              </div>
            </template>

            <!-- MODE B: Ausum Private ERP Modules & Impact Summary -->
            <template v-else-if="project.isPrivate && project.modules">
              <div class="p-5 sm:p-6 space-y-5">
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                  <div v-for="stat in project.impactStats" :key="stat.label" class="text-center p-2.5 rounded-xl bg-white/[0.03]">
                    <div class="font-display font-bold text-lg sm:text-xl text-amber-400">{{ stat.value }}</div>
                    <div class="font-mono text-[10px] text-zinc-400">{{ stat.label }}</div>
                  </div>
                </div>

                <div class="flex flex-wrap gap-1.5">
                  <button
                    v-for="(mod, mIdx) in project.modules"
                    :key="mod.name"
                    type="button"
                    :class="[
                      'px-3 py-1.5 rounded-lg font-mono text-[11px] transition-colors cursor-pointer',
                      activeAusumModule === mIdx
                        ? 'bg-amber-500 text-zinc-950 font-semibold'
                        : 'bg-white/[0.04] text-zinc-300 hover:bg-white/[0.08]',
                    ]"
                    @click="activeAusumModule = mIdx"
                  >
                    {{ mod.name }}
                  </button>
                </div>

                <p class="text-sm text-zinc-300 leading-relaxed pt-1 border-t border-white/[0.06]">
                  {{ project.modules[activeAusumModule].detail }}
                </p>
              </div>
            </template>

            <!-- MODE C: Clean Architecture Summary for Repo Apps -->
            <template v-else-if="project.highlights">
              <div class="p-6 sm:p-7 space-y-4">
                <div class="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Key Engineering Highlights</div>
                <ul class="space-y-3 text-sm text-zinc-300">
                  <li v-for="item in project.highlights" :key="item" class="flex items-start gap-2.5">
                    <span class="text-amber-400 mt-0.5">&#10003;</span>
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>
            </template>
          </div>
        </article>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- SERVICES INDEX (STICKY EDITORIAL SPLIT, OPEN HAIRLINE ROWS)         -->
    <!-- =================================================================== -->
    <section id="home-services" class="py-20 border-b border-white/[0.06]">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <!-- Sticky Left Overview -->
        <div class="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          <span class="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block">Services</span>
          <h2 class="font-display text-3xl sm:text-4xl font-bold tracking-tight text-alabaster leading-[1.1]">
            Design, code, and upkeep under one roof.
          </h2>
          <p class="text-sm text-zinc-400 leading-relaxed">
            Every engagement spans from brand marks and Figma wireframes to full-stack development, revamps, and cloud hosting.
          </p>

          <button
            type="button"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 font-mono text-xs text-zinc-200 hover:text-amber-400 transition-colors cursor-pointer"
            @click="emit('navigate', 'services')"
          >
            Explore All Services &rarr;
          </button>
        </div>

        <!-- Right Interactive Hairline Accordion Rows -->
        <div class="lg:col-span-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          <div
            v-for="(svc, idx) in offeredServices"
            :key="svc.id"
            class="transition-colors"
            :class="activeServiceIdx === idx ? 'bg-white/[0.02]' : 'hover:bg-white/[0.015]'"
          >
            <button
              type="button"
              class="w-full py-6 px-3 sm:px-5 text-left flex items-start justify-between gap-4 cursor-pointer"
              @click="toggleServiceRow(idx)"
            >
              <div class="flex items-start gap-4 min-w-0">
                <span
                  :class="[
                    'font-mono text-xs pt-1 shrink-0 transition-colors',
                    activeServiceIdx === idx ? 'text-amber-400 font-bold' : 'text-zinc-500',
                  ]"
                >
                  {{ svc.code }}
                </span>

                <div class="space-y-1.5 min-w-0">
                  <div class="flex flex-wrap items-center gap-2.5">
                    <h3 class="font-display text-lg sm:text-xl font-bold text-alabaster">{{ svc.title }}</h3>
                    <span class="font-mono text-[11px] px-2 py-0.5 rounded bg-white/[0.04] text-zinc-400">
                      {{ svc.timeline }}
                    </span>
                  </div>
                  <p class="text-sm text-zinc-400 leading-relaxed max-w-2xl">{{ svc.description }}</p>
                </div>
              </div>

              <span
                :class="[
                  'w-7 h-7 rounded-lg border flex items-center justify-center font-mono text-xs shrink-0 mt-0.5 transition-transform duration-200',
                  activeServiceIdx === idx
                    ? 'rotate-180 border-amber-500/45 text-amber-400 bg-amber-500/10'
                    : 'border-white/10 text-zinc-400 bg-zinc-950/70',
                ]"
              >
                &#9662;
              </span>
            </button>

            <!-- Expanded Deliverables + Direct Quote Link -->
            <div v-if="activeServiceIdx === idx" class="px-3 sm:px-5 pb-6 pl-10 sm:pl-14 space-y-4">
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="item in svc.deliverables"
                  :key="item"
                  class="px-3 py-1 rounded-lg bg-zinc-950/90 border border-white/[0.07] font-mono text-xs text-zinc-300"
                >
                  &#10003; {{ item }}
                </span>
              </div>
              <button
                type="button"
                class="font-mono text-xs text-amber-400 hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                @click="emit('selectService', svc.title)"
              >
                Quote {{ svc.title }} &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- PROCESS (CONNECTED 5-STAGE MILESTONE RAIL — ZERO BOX REPETITION)    -->
    <!-- =================================================================== -->
    <section id="home-process" class="py-16 sm:py-20 border-b border-white/[0.06]">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div class="space-y-2">
          <span class="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block">Process</span>
          <h2 class="font-display text-3xl sm:text-4xl font-bold tracking-tight text-alabaster">From Idea to Live</h2>
        </div>
        <span class="font-mono text-xs text-zinc-400">Typical launch: 2–3 weeks end-to-end</span>
      </div>

      <!-- Desktop Horizontal Track / Mobile Left Rail -->
      <div class="relative">
        <div class="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-5 border-l lg:border-l-0 border-white/10 pl-6 lg:pl-0">
          <div
            v-for="(item, idx) in processSteps"
            :key="item.step"
            class="relative group"
            @mouseenter="hoveredProcessStep = idx"
            @mouseleave="hoveredProcessStep = null"
          >
            <!-- Milestone Marker Dot + Clean Inter-Step Connector (Never overlaps text) -->
            <div class="relative flex items-center mb-3.5">
              <div
                :class="[
                  'w-8 h-8 rounded-full border font-mono text-xs font-bold flex items-center justify-center transition-all -ml-[41px] lg:ml-0 relative z-10 shrink-0',
                  hoveredProcessStep === idx
                    ? 'bg-amber-500 border-amber-300 text-zinc-950 scale-110 shadow-[0_0_18px_rgba(245,158,11,0.5)]'
                    : 'bg-[#0C0C10] border-white/20 text-amber-400',
                ]"
              >
                {{ item.step }}
              </div>

              <!-- Connecting Horizontal Segment to Next Milestone (Desktop only, stops cleanly at step 05) -->
              <div
                v-if="idx < processSteps.length - 1"
                class="hidden lg:block absolute top-1/2 -translate-y-1/2 left-10 -right-3 h-[1px] bg-gradient-to-r from-amber-500/35 via-white/15 to-white/10"
                aria-hidden="true"
              ></div>
            </div>

            <div class="space-y-2.5 lg:pr-2">
              <span class="inline-block font-mono text-[11px] uppercase tracking-wider text-amber-300/90 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-md">
                {{ item.duration }}
              </span>
              <h3 class="font-display text-lg font-bold text-alabaster group-hover:text-amber-300 transition-colors">
                {{ item.phase }}
              </h3>
              <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">{{ item.summary }}</p>

              <div class="flex flex-wrap gap-1.5 pt-1">
                <span
                  v-for="out in item.outputs"
                  :key="out"
                  class="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.04] text-zinc-300 border border-white/[0.06]"
                >
                  {{ out }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- 5. PLANS (DISTINCTIVE QUOTE TIERS)                                  -->
    <!-- =================================================================== -->
    <section id="home-plans" class="py-20">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
        <div>
          <span class="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block mb-2">04 / Plans</span>
          <h2 class="font-display text-3xl sm:text-4xl font-bold tracking-tight text-alabaster mb-2">
            Pick a plan name to request a quote.
          </h2>
          <p class="text-sm text-zinc-400 max-w-xl">
            Every project is scoped to your goals, whether you want managed growth or full source ownership.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 self-start lg:self-end">
          <div class="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/35">
            <span class="w-2 h-2 rounded-full bg-amber-400"></span>
            <span class="font-mono text-xs text-amber-300 font-semibold">Starting at just &#8377;10,000</span>
          </div>
          <button
            type="button"
            class="px-3.5 py-2 rounded-full bg-zinc-900/90 hover:bg-zinc-800 border border-white/10 font-mono text-xs text-zinc-300 hover:text-amber-400 transition-colors cursor-pointer"
            @click="emit('navigate', 'compare')"
          >
            Compare Plans &rarr;
          </button>
        </div>
      </div>

      <div ref="homePlansGridRef" class="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8 items-stretch relative">
        <!-- LaunchPad (Stacked behind Growth Engine on scroll-in, emerges left) -->
        <div
          :style="leftCardStyle"
          :class="[
            'lg:col-span-4 rounded-3xl bg-[#101015] border border-white/10 p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-white/25 relative z-10 will-change-transform',
            { 'pointer-events-none': wingsHidden },
          ]"
        >
          <div>
            <div class="mb-4">
              <span class="font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-md bg-zinc-800/90 text-zinc-300 border border-white/10">
                Template-Style Build
              </span>
            </div>

            <h3 class="font-display text-2xl font-bold text-alabaster mb-1.5">LaunchPad</h3>
            <p class="text-sm text-zinc-400 leading-relaxed mb-5">
              Fast, reliable web presence for clinics, creators, and local brands using a clean template-style layout with routine care handled.
            </p>

            <div class="grid grid-cols-2 gap-2.5 pt-5 border-t border-white/[0.07] mb-7">
              <div class="px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-zinc-200 font-medium">
                Template-Style Layout
              </div>
              <div class="px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-zinc-200 font-medium">
                Routine Upkeep
              </div>
              <div class="px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-zinc-200 font-medium">
                Managed Hosting
              </div>
              <div class="px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-zinc-200 font-medium">
                Foundational SEO
              </div>
            </div>
          </div>

          <button
            type="button"
            class="w-full py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/15 text-alabaster font-semibold text-sm transition-colors cursor-pointer"
            @click="emit('choosePlan', 'LaunchPad', 'Template-Style Managed Website')"
          >
            Quote LaunchPad &rarr;
          </button>
        </div>

        <!-- Growth Engine (Front Center Anchor Deck Card) -->
        <div
          :style="centerCardStyle"
          class="lg:col-span-4 rounded-3xl bg-gradient-to-b from-[#291C0B] via-[#15110B] to-[#0B0B0F] border border-amber-500/60 p-6 sm:p-7 flex flex-col justify-between relative z-20 shadow-[0_0_45px_rgba(245,158,11,0.16)] will-change-transform"
        >
          <div class="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-amber-500 text-zinc-950 font-mono text-[10px] font-bold tracking-wider uppercase">
            Most Requested
          </div>

          <div>
            <div class="mb-4 mt-1">
              <span class="font-mono text-[11px] uppercase tracking-widest text-amber-400 font-semibold">
                Custom Brand + Full Care
              </span>
            </div>

            <h3 class="font-display text-2xl font-bold text-alabaster mb-1.5">Growth Engine</h3>
            <p class="text-sm text-zinc-300 leading-relaxed mb-5">
              Custom UI/UX, original logo work, strong search optimization, and priority updates for businesses focused on growth.
            </p>

            <div class="px-3.5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 mb-5">
              <span class="font-mono text-[11px] text-amber-300 block">
                Includes custom logo, Figma UI/UX, monthly reports &amp; Cloudflare DNS care
              </span>
            </div>

            <ul class="space-y-2.5 text-sm text-zinc-200 border-t border-amber-500/20 pt-4 mb-7">
              <li class="flex items-center gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span> Custom UI/UX &amp; brand identity</li>
              <li class="flex items-center gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span> Priority design &amp; content updates</li>
              <li class="flex items-center gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span> Deep schema SEO &amp; monthly analytics</li>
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

        <!-- Sovereign Build (Stacked behind Growth Engine on scroll-in, emerges right) -->
        <div
          :style="rightCardStyle"
          :class="[
            'lg:col-span-4 rounded-3xl bg-gradient-to-br from-[#0F1D2C] via-[#0C1017] to-[#0A0A0D] border border-sky-400/35 p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-sky-400/55 relative z-10 will-change-transform',
            { 'pointer-events-none': wingsHidden },
          ]"
        >
          <div>
            <div class="mb-4">
              <span class="font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-md bg-sky-500/10 text-sky-300 border border-sky-400/25">
                100% Ownership
              </span>
            </div>

            <h3 class="font-display text-2xl font-bold text-alabaster mb-1.5">Sovereign Build</h3>
            <p class="text-sm text-zinc-400 leading-relaxed mb-4">
              Custom UI/UX, brand design, and codebase built with zero lock-in. Every repository and asset transfers directly to you.
            </p>

            <div class="px-3.5 py-2.5 rounded-xl bg-sky-500/[0.08] border border-sky-400/20 mb-4">
              <div class="font-mono text-[11px] text-sky-300 font-semibold">Full Git Repo + Design Assets Handover</div>
            </div>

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
                {{ includeHandoverMaintenance ? '✓ Care Lite add-on included' : '+ Add Care Lite (Maintenance-Only)' }}
              </span>
              <span class="font-mono text-[10px] uppercase opacity-75">Optional</span>
            </button>

            <ul class="space-y-2 text-sm text-zinc-300 border-t border-white/[0.07] pt-4 mb-7">
              <li class="flex items-center gap-2"><span class="text-sky-400">&#10003;</span> Custom UI/UX, brand &amp; codebase</li>
              <li class="flex items-center gap-2"><span class="text-sky-400">&#10003;</span> Client-owned hosting &amp; domain setup</li>
              <li class="flex items-center gap-2"><span class="text-sky-400">&#10003;</span> Launch SEO &amp; team documentation</li>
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

      <!-- Existing Site Revamp + Commerce & Web Apps Split Row -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Revamp & Updates (Existing Sites) -->
        <div class="rounded-3xl bg-gradient-to-br from-emerald-500/[0.09] via-[#0B1210] to-[#0A0D0C] border border-emerald-500/35 p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div class="space-y-2.5">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                Existing Sites
              </span>
              <h3 class="font-display text-lg font-bold text-alabaster">Revamp &amp; Updates</h3>
            </div>
            <p class="text-sm text-zinc-400 leading-relaxed">
              Need an existing website redesigned, copy &amp; banners updated, mobile layout bugs fixed, or ongoing monthly updates without starting over?
            </p>
            <div class="flex flex-wrap gap-2 pt-1">
              <span class="font-mono text-[11px] px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-200 border border-emerald-500/25">Site Redesign</span>
              <span class="font-mono text-[11px] px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-200 border border-emerald-500/25">Content Updates</span>
              <span class="font-mono text-[11px] px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-200 border border-emerald-500/25">Speed &amp; Bug Fixes</span>
            </div>
          </div>
          <button
            type="button"
            class="px-5 py-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/45 text-emerald-200 font-semibold text-xs sm:text-sm shrink-0 cursor-pointer self-start"
            @click="emit('choosePlan', 'Revamp & Updates', 'Existing Site Redesign & Content Updates')"
          >
            Quote Revamp &amp; Updates &rarr;
          </button>
        </div>

        <!-- Commerce & Web Apps -->
        <div class="rounded-3xl bg-charcoal border border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div class="space-y-2.5">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/25">
                Custom Scope
              </span>
              <h3 class="font-display text-lg font-bold text-alabaster">Commerce &amp; Web Apps</h3>
            </div>
            <p class="text-sm text-zinc-400 leading-relaxed">
              Building an online store, multi-role ERP workflow, or financial dashboard? Scoped and quoted clearly by product requirements.
            </p>
            <div class="flex flex-wrap gap-2 pt-1">
              <span class="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] text-zinc-300 border border-white/[0.07]">E-Commerce &amp; Cart</span>
              <span class="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] text-zinc-300 border border-white/[0.07]">Payment Checkouts</span>
              <span class="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] text-zinc-300 border border-white/[0.07]">ERP &amp; Dashboards</span>
            </div>
          </div>
          <button
            type="button"
            class="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs sm:text-sm shrink-0 cursor-pointer self-start"
            @click="emit('choosePlan', 'Bespoke Commerce & Apps', 'Custom Storefront, ERP or Web App')"
          >
            Scope Custom Build &rarr;
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
