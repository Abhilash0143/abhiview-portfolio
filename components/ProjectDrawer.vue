<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import type { ProjectKey } from './WorkSection.vue'

const props = defineProps<{
  projectKey: ProjectKey | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'buildSimilar'): void
}>()

const isVisible = ref(false)
const isSlidingIn = ref(false)
const activeStepIdx = ref(0)

interface CaseStudy {
  tag: string
  title: string
  role: string
  context: string
  status: string
  repo: string
  liveUrl?: string
  challenge: string
  solution: string
  metrics?: { value: string; label: string }[]
  modules: { title: string; detail: string }[]
  stack: string[]
  process: { step: string; title: string; detail: string }[]
}

const PROJECT_DETAILS: Record<ProjectKey, CaseStudy> = {
  maruthi: {
    tag: 'Production Client Site & Infrastructure',
    title: 'Maruthi Homoeo Clinic & Pharmacy',
    role: 'UI/UX, Brand, Frontend & Cloud Infra',
    context: 'Maruthi Homoeo Centre (Est. 2004, Bengaluru)',
    status: 'Live in Production',
    repo: 'https://github.com/maruthihomoeo/Maruthi-Homoeo',
    liveUrl: 'https://maruthihomoeo.com',
    challenge:
      'An established clinical practice and retail/wholesale homeopathic pharmacy in Rajajinagar needed a credible, fast digital storefront to showcase German and Indian remedies, clarify consultation timings, and convert local patients into WhatsApp/courier orders.',
    solution:
      'Designed and built a lightweight, mobile-first web experience combining clear clinical trust signals, structured healthcare SEO, and Cloudflare edge security & DNS routing.',
    modules: [
      {
        title: 'Mobile-First Clinical & Pharmacy UX',
        detail: 'Structured consultation services, authorized brand listings, and location details for instant scanning on 4G mobile devices.',
      },
      {
        title: 'Direct WhatsApp & Courier Conversion',
        detail: 'Streamlined prescription inquiry and pan-India courier ordering entry points directly from mobile screens.',
      },
      {
        title: 'Technical & Local SEO Architecture',
        detail: 'Implemented semantic HTML, OpenGraph tags, and structured MedicalClinic JSON-LD schema for local search visibility.',
      },
      {
        title: 'Cloudflare DNS, SSL & Business Email',
        detail: 'Configured DNS records, edge caching, strict TLS certificates, and custom domain email routing.',
      },
    ],
    stack: ['UI/UX Design', 'Responsive Frontend', 'JSON-LD SEO', 'Cloudflare DNS'],
    process: [
      {
        step: '01',
        title: 'Discovery & Clinic Mapping',
        detail: 'Audited patient questions, consultation hours, wholesale/retail categories, and courier ordering workflows.',
      },
      {
        step: '02',
        title: 'Brand & UI/UX Design',
        detail: 'Designed a calm, high-trust visual hierarchy highlighting clinical credibility and genuine pharmacy brands.',
      },
      {
        step: '03',
        title: 'Responsive Development',
        detail: 'Built fast-loading responsive pages with clear call, map, and WhatsApp prescription actions.',
      },
      {
        step: '04',
        title: 'SEO & Cloudflare Launch',
        detail: 'Added structured schema markup, SSL hardening, CDN caching, and custom domain email routing.',
      },
    ],
  },
  ausum: {
    tag: 'Internship Contribution • Private Manufacturing ERP',
    title: 'Ausum — Gold Manufacturing Operations Dashboard',
    role: 'Software Engineering Intern',
    context: 'Jewellery Manufacturing Operations Platform (NDA)',
    status: 'Shipped in Production',
    repo: '',
    challenge:
      'Jewellery manufacturing floors deal with tight gold weight tolerances and multi-stage artisan (karigar) outwork. Manual paper tracking across external orders, store transfers, and artisan billing created audit discrepancies and missed delivery deadlines.',
    solution:
      'Contributed to digitizing the end-to-end operations floor into a unified internal dashboard—connecting client & store transactions, karigar output tracking, automated weight audit trails, and role-based access control.',
    metrics: [
      { value: '30%', label: 'Production Boost' },
      { value: '20%', label: 'Fewer Audit Errors' },
      { value: '15+', label: 'Modules Shipped' },
      { value: '0', label: 'Downtime' },
    ],
    modules: [
      {
        title: 'External & Store Transactions',
        detail: 'Full transaction management for outside clients and the in-house store with order status, gold weight tracking, and timeline history.',
      },
      {
        title: 'Artisan (Karigar) Output Tracking',
        detail: 'Tracks each karigar’s daily production, billing calculations, outwork assignments, and completion status.',
      },
      {
        title: 'Automated Audit Trail',
        detail: 'Real-time logs for every transaction, material movement, and weight discrepancy—reducing audit errors by 20%.',
      },
      {
        title: 'Delivery Date Calendar & Alerts',
        detail: 'Tracks promised delivery dates with overdue alerts and team-wise workload visibility across the floor.',
      },
      {
        title: 'Stock Reports & Bulk Ledger',
        detail: 'Live stock reports, item-wise ledger views, and bulk import tooling for rapid data entry across product categories.',
      },
      {
        title: 'Teams & Role-Based Access Control',
        detail: 'Granular RBAC permissions for owners, managers, and floor staff so each role sees only what they need.',
      },
    ],
    stack: ['Operations ERP', 'Transaction & Weight Ledger', 'Audit Logging', 'RBAC'],
    process: [
      {
        step: '01',
        title: 'Operations Floor Audit',
        detail: 'Studied manual order books, karigar outwork slips, and weight reconciliation steps to eliminate paper bottlenecks.',
      },
      {
        step: '02',
        title: 'Transactions & Karigar Modules',
        detail: 'Built inbound/outbound transaction workflows, order timelines, and karigar daily production & billing views.',
      },
      {
        step: '03',
        title: 'Audit Trail & Stock Ledger',
        detail: 'Shipped automated weight discrepancy logging, delivery date overdue alerts, and bulk item-wise stock imports.',
      },
      {
        step: '04',
        title: 'RBAC & Zero-Downtime Rollout',
        detail: 'Configured role-based views for owners, managers, and floor staff with 0 downtime since launch.',
      },
    ],
  },
  finance: {
    tag: 'FinTech Analytics • Live Application',
    title: 'Executive Finance & Cash-Flow Dashboard',
    role: 'Product Design & Frontend Engineering',
    context: 'Personal / Portfolio Production App',
    status: 'Live on Vercel',
    repo: 'https://github.com/Abhilash0143/Finance-Dashboard',
    liveUrl: 'https://finance-dashboard-abhilash.vercel.app/',
    challenge:
      'Raw multi-period financial spreadsheets hide cash-flow velocity, recurring expense spikes, and category burn ratios behind dense rows of numbers.',
    solution:
      'Engineered a strictly typed TypeScript analytics dashboard that turns raw transaction records into crisp executive KPIs, period comparisons, and clear cash-flow visualizations.',
    modules: [
      {
        title: 'Executive KPI & Cash-Flow Summary',
        detail: 'Surfaces total inflows, outflows, net balance, and period-over-period comparisons at a glance.',
      },
      {
        title: 'Strictly Typed Ledger Models',
        detail: 'TypeScript interfaces enforce consistent transaction parsing, category grouping, and aggregation selectors.',
      },
      {
        title: 'Interactive Period & Category Filters',
        detail: 'Allows drilling down across timeframes and expense categories with responsive chart updates.',
      },
      {
        title: 'Responsive Layout & Vercel CI/CD',
        detail: 'Optimized chart readability across desktop and mobile viewports with automated Vercel deployment.',
      },
    ],
    stack: ['TypeScript', 'Data Visualization', 'Responsive UI', 'Vercel'],
    process: [
      {
        step: '01',
        title: 'Ledger Schema Modeling',
        detail: 'Defined strict TypeScript types for transactions, categories, and multi-period cash-flow aggregations.',
      },
      {
        step: '02',
        title: 'Executive Dashboard UI',
        detail: 'Designed high-contrast KPI summary cards and clear visual hierarchy for quick financial scanning.',
      },
      {
        step: '03',
        title: 'Charts & Filtering Engine',
        detail: 'Implemented interactive timeframe switching and category breakdown visualizations.',
      },
      {
        step: '04',
        title: 'Verification & Deployment',
        detail: 'Validated calculation accuracy across datasets, tuned responsive breakpoints, and deployed to Vercel.',
      },
    ],
  },
  ecommerce: {
    tag: 'E-Commerce Storefront • Live Application',
    title: 'E-Commerce Storefront & Shopping Experience',
    role: 'UI/UX Design & Frontend Development',
    context: 'Full-Featured E-Commerce Web App',
    status: 'Live on Vercel',
    repo: 'https://github.com/Abhilash0143',
    liveUrl: 'https://e-commerce-project-abhilash.vercel.app/',
    challenge:
      'Storefronts lose conversions when product filtering feels sluggish, product cards lack hierarchy, or updating cart quantities interrupts the browsing flow.',
    solution:
      'Built a clean, responsive e-commerce storefront prioritizing fast catalog discovery, instant category filtering, reactive cart state, and a friction-free checkout flow.',
    modules: [
      {
        title: 'Catalog Grid & Category Discovery',
        detail: 'Responsive product showcase with clean imagery, pricing hierarchy, and instant category filtering.',
      },
      {
        title: 'Product Detail & Selection UX',
        detail: 'Focused product views with clear descriptions, availability cues, and one-click add-to-cart actions.',
      },
      {
        title: 'Reactive Shopping Cart State',
        detail: 'Instant quantity increment/decrement, item removal, and live order subtotal calculation without page reloads.',
      },
      {
        title: 'Mobile-Optimized Checkout Flow',
        detail: 'Clean form validation and mobile-friendly summary layout deployed live on Vercel.',
      },
    ],
    stack: ['E-Commerce UI', 'Cart State Management', 'Responsive Design', 'Vercel'],
    process: [
      {
        step: '01',
        title: 'Storefront Information Architecture',
        detail: 'Mapped user browsing journeys from landing discovery to category filtering and checkout.',
      },
      {
        step: '02',
        title: 'UI/UX & Product Card Craft',
        detail: 'Designed clear product cards, spacing, and visual contrast for effortless mobile and desktop shopping.',
      },
      {
        step: '03',
        title: 'Catalog & Cart Engineering',
        detail: 'Implemented dynamic product filtering, cart persistence, and live price/quantity calculations.',
      },
      {
        step: '04',
        title: 'Cross-Device QA & Launch',
        detail: 'Tested cart edge cases and responsive layouts before publishing live on Vercel.',
      },
    ],
  },
  inventory: {
    tag: 'Operations App • Vue.js',
    title: 'Inventory & Inbound Operations System',
    role: 'UI/UX Design & Vue.js Engineering',
    context: 'Stock Control & Inbound Tracking App',
    status: 'Open Source Repository',
    repo: 'https://github.com/Abhilash0143/Inventory-Management-System',
    challenge:
      'Warehouse and operations teams tracking stock in manual spreadsheets face frequent SKU count mismatches, slow item lookups, and delayed restock alerts.',
    solution:
      'Built a reactive Vue.js operations dashboard with structured inbound batch logging, instant multi-field SKU filtering, and automated low-stock threshold flags.',
    modules: [
      {
        title: 'Inbound Shipment & Batch Logging',
        detail: 'Structured intake forms replace ad-hoc spreadsheet rows with deterministic stock level updates.',
      },
      {
        title: 'Instant SKU Search & Filtering',
        detail: 'Fast client-side search across item codes, names, and categories for warehouse operators.',
      },
      {
        title: 'Low-Stock Threshold Alerts',
        detail: 'Visual warning badges automatically flag SKUs approaching minimum safety stock levels.',
      },
      {
        title: 'Clean Operational Table UI',
        detail: 'High-contrast tabular layout designed for rapid scanning and keyboard-friendly CRUD updates.',
      },
    ],
    stack: ['Vue.js', 'Reactive State', 'CRUD Workflows', 'Operations UI'],
    process: [
      {
        step: '01',
        title: 'Operations Bottleneck Audit',
        detail: 'Identified common manual spreadsheet errors in inbound receiving and stock deductions.',
      },
      {
        step: '02',
        title: 'Table & Alert UI Design',
        detail: 'Designed clean inventory tables with clear stock health badges and minimal visual noise.',
      },
      {
        step: '03',
        title: 'Vue CRUD & State Logic',
        detail: 'Implemented reactive SKU addition, inbound increments, dispatch updates, and search filtering.',
      },
      {
        step: '04',
        title: 'Edge-Case QA',
        detail: 'Verified negative-stock guards, threshold triggers, and fast operator entry flows.',
      },
    ],
  },
}

const currentProject = computed(() => (props.projectKey ? PROJECT_DETAILS[props.projectKey] : null))

let closeTimer: ReturnType<typeof setTimeout> | null = null

watch(
  () => props.projectKey,
  (val) => {
    if (closeTimer) {
      clearTimeout(closeTimer)
      closeTimer = null
    }
    if (val) {
      activeStepIdx.value = 0
      isVisible.value = true
      if (typeof document !== 'undefined') document.body.style.overflow = 'hidden'
      requestAnimationFrame(() => {
        isSlidingIn.value = true
      })
    } else {
      isSlidingIn.value = false
      closeTimer = setTimeout(() => {
        isVisible.value = false
        if (typeof document !== 'undefined') document.body.style.overflow = ''
      }, 280)
    }
  },
)

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.projectKey) emit('close')
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  if (closeTimer) clearTimeout(closeTimer)
  if (typeof document !== 'undefined') document.body.style.overflow = ''
})
</script>

<template>
  <div
    v-if="isVisible"
    id="project-drawer-backdrop"
    class="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm transition-opacity"
    @click="emit('close')"
  >
    <aside
      id="project-drawer"
      :class="[
        'fixed top-0 right-0 bottom-0 w-full max-w-2xl bg-[#0E0E12] border-l border-white/10 p-6 sm:p-9 flex flex-col justify-between overflow-y-auto shadow-2xl transform transition-transform duration-300',
        isSlidingIn ? 'translate-x-0' : 'translate-x-full',
      ]"
      @click.stop
    >
      <div v-if="currentProject" class="space-y-7">
        <!-- Drawer Header -->
        <div class="flex items-center justify-between pb-5 border-b border-white/10">
          <span id="drawer-tag" class="font-mono text-xs text-amber-400">{{ currentProject.tag }}</span>
          <button
            type="button"
            aria-label="Close drawer"
            class="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            @click="emit('close')"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <!-- Title & Metadata Strip -->
        <div>
          <h3 id="drawer-title" class="font-display text-2xl sm:text-3xl font-bold text-alabaster mb-4">
            {{ currentProject.title }}
          </h3>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-zinc-950/90 border border-white/[0.07]">
            <div>
              <span class="font-mono text-[10px] uppercase text-zinc-500 block">Role</span>
              <span class="text-xs text-zinc-200 font-medium">{{ currentProject.role }}</span>
            </div>
            <div>
              <span class="font-mono text-[10px] uppercase text-zinc-500 block">Context</span>
              <span class="text-xs text-zinc-200 font-medium">{{ currentProject.context }}</span>
            </div>
            <div>
              <span class="font-mono text-[10px] uppercase text-zinc-500 block">Status</span>
              <span class="text-xs text-amber-400 font-mono font-medium">{{ currentProject.status }}</span>
            </div>
          </div>
        </div>

        <!-- Verified Impact Metrics (if present) -->
        <div v-if="currentProject.metrics" class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div
            v-for="m in currentProject.metrics"
            :key="m.label"
            class="p-3 rounded-xl bg-amber-500/[0.06] border border-amber-500/20 text-center"
          >
            <div class="font-display text-xl font-bold text-amber-400">{{ m.value }}</div>
            <div class="font-mono text-[10px] text-zinc-300 mt-0.5">{{ m.label }}</div>
          </div>
        </div>

        <!-- Problem & Solution -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm leading-relaxed">
          <div class="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <h4 class="font-mono text-[11px] uppercase tracking-wider text-rose-400 mb-2">The Challenge</h4>
            <p class="text-zinc-400 text-xs sm:text-sm">{{ currentProject.challenge }}</p>
          </div>
          <div class="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <h4 class="font-mono text-[11px] uppercase tracking-wider text-emerald-400 mb-2">The Solution</h4>
            <p class="text-zinc-300 text-xs sm:text-sm">{{ currentProject.solution }}</p>
          </div>
        </div>

        <!-- Key Modules / Architecture -->
        <div>
          <h4 class="font-mono text-xs uppercase tracking-wider text-sky-400 mb-3">What Was Built</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              v-for="mod in currentProject.modules"
              :key="mod.title"
              class="p-3.5 rounded-xl bg-zinc-950/75 border border-white/[0.06]"
            >
              <div class="font-display text-sm font-semibold text-alabaster mb-1">{{ mod.title }}</div>
              <p class="text-xs text-zinc-400 leading-relaxed">{{ mod.detail }}</p>
            </div>
          </div>
        </div>

        <!-- Interactive Step-by-Step Build Process -->
        <div class="p-4 sm:p-5 rounded-2xl bg-zinc-950/90 border border-white/[0.08]">
          <div class="flex items-center justify-between mb-3">
            <h4 class="font-mono text-xs uppercase tracking-wider text-amber-400">Build Process</h4>
            <span class="font-mono text-[11px] text-zinc-500">Step {{ currentProject.process[activeStepIdx].step }} / 04</span>
          </div>
          <div class="grid grid-cols-4 gap-1.5 mb-4">
            <button
              v-for="(pStep, idx) in currentProject.process"
              :key="pStep.step"
              type="button"
              :class="[
                'py-2 rounded-lg font-mono text-[11px] border transition-all cursor-pointer',
                activeStepIdx === idx
                  ? 'bg-amber-500 text-zinc-950 border-amber-400 font-bold'
                  : 'bg-white/[0.04] text-zinc-400 border-white/[0.06] hover:text-white',
              ]"
              @click="activeStepIdx = idx"
            >
              Step {{ pStep.step }}
            </button>
          </div>
          <div>
            <div class="font-display font-semibold text-alabaster text-base">
              {{ currentProject.process[activeStepIdx].title }}
            </div>
            <p class="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">
              {{ currentProject.process[activeStepIdx].detail }}
            </p>
          </div>
        </div>

        <!-- Tech Stack -->
        <div class="flex flex-wrap gap-1.5">
          <span
            v-for="item in currentProject.stack"
            :key="item"
            class="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] font-mono text-[11px] text-zinc-300"
          >
            {{ item }}
          </span>
        </div>
      </div>

      <!-- Drawer Footer -->
      <div class="pt-6 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <a
            v-if="currentProject?.liveUrl"
            :href="currentProject.liveUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 font-mono text-xs text-sky-400 hover:text-sky-300 transition-colors"
          >
            <span>Open Live</span>
            <span>&nearr;</span>
          </a>
          <a
            v-if="currentProject?.repo"
            id="drawer-github"
            :href="currentProject.repo"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 hover:text-amber-400 transition-colors"
          >
            <span>Repository</span>
            <span>&nearr;</span>
          </a>
          <span v-else-if="!currentProject?.liveUrl" class="font-mono text-xs text-zinc-500">Private Client / Internship Build</span>
        </div>
        <NuxtLink
          to="/contact"
          class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs transition-colors"
          @click.prevent="emit('buildSimilar')"
        >
          Build Something Similar
        </NuxtLink>
      </div>
    </aside>
  </div>
</template>
