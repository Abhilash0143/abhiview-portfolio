<script setup lang="ts">
import { computed, ref } from 'vue'
import type { PageId } from './SiteHeader.vue'
import type { ProjectKey } from './WorkSection.vue'

const emit = defineEmits<{
  (e: 'navigate', pageId: PageId): void
  (e: 'openProject', key: ProjectKey): void
}>()

interface TreeProject {
  key: ProjectKey
  title: string
  type: string
  summary: string
  stack: string[]
}

interface ExperienceNode {
  id: 'compassco' | 'bluemoon' | 'mediamart' | 'freelance'
  role: string
  company: string
  companyUrl?: string
  faviconUrl?: string
  period: string
  location: string
  summary: string
  highlights: string[]
  deliverableTags?: string[]
  projects: TreeProject[]
}

const sortOrder = ref<'chronological' | 'latest'>('latest')

const rawExperience: ExperienceNode[] = [
  {
    id: 'compassco',
    role: 'Graphics & Web Designer',
    company: 'Compassco',
    companyUrl: 'https://www.compassco.in',
    faviconUrl: '/logos/compassco.png',
    period: 'Oct 2024 – Feb 2026',
    location: 'Bengaluru, IN',
    summary:
      'Designed web pages, product visuals, and brand graphics for custom workstations, gaming PCs, and computer hardware.',
    highlights: [
      'Designed product showcase pages, web banners, and responsive UI sections for custom desktop builds.',
      'Created visual identity collateral and promotional graphics across core hardware product lines.',
    ],
    deliverableTags: ['Web UI Design', 'Product Graphics', 'Brand Collateral', 'Marketing Visuals'],
    projects: [],
  },
  {
    id: 'bluemoon',
    role: 'Software Engineer Intern',
    company: 'Bluemoon Innovations',
    companyUrl: 'https://www.bluemooninnovations.com',
    period: 'Mar 2026 – Jun 2026',
    location: 'Product & Software Studio',
    summary:
      'Built internal operations software and manufacturing workflow screens, shipping 15+ modules with zero downtime.',
    highlights: [
      'Developed core modules for external and store transfers, karigar output billing, and automated weight audit trails.',
      'Contributed to a 30% production boost and 20% fewer weight audit discrepancies across live floor operations.',
    ],
    projects: [
      {
        key: 'ausum',
        title: 'Ausum Gold Manufacturing ERP',
        type: 'Private Manufacturing ERP (NDA)',
        summary:
          'Digitized jewellery floor operations including store transfers, artisan weight billing, automated audit trails, stock ledger, and role permissions.',
        stack: ['Manufacturing ERP', 'Audit Trail', 'Karigar Billing', 'RBAC'],
      },
    ],
  },
  {
    id: 'mediamart',
    role: 'Graphics & Web Designer',
    company: 'Mediamart',
    faviconUrl: '/logos/mediamart.png',
    period: 'Jun 2026 – Oct 2026',
    location: 'Design & Digital Media',
    summary:
      'Designed responsive client websites, digital creatives, and brand assets across fast agency turnarounds.',
    highlights: [
      'Designed landing pages, UI components, and campaign graphics for retail and service clients.',
      'Produced both print-ready collateral and web-optimized graphics for multi-channel launches.',
    ],
    deliverableTags: ['Website Design', 'Graphic Design', 'Brand Identity', 'Social & Print Assets'],
    projects: [],
  },
  {
    id: 'freelance',
    role: 'Full-Stack Developer & Designer',
    company: 'Independent / Freelance',
    period: 'Oct 2026 – Present',
    location: 'Bengaluru, IN • Remote',
    summary:
      'Working directly with clinics, founders, and local businesses to handle design, logos, full-stack code, SEO, and hosting.',
    highlights: [
      'Ship complete client websites and web apps from Figma prototypes to Cloudflare and Vercel production.',
      'Projects start at just ₹10,000, covering template-style launches, custom builds, and full source handovers.',
    ],
    projects: [
      {
        key: 'maruthi',
        title: 'Maruthi Homoeo Clinic & Pharmacy',
        type: 'Live Client Site • maruthihomoeo.com',
        summary:
          'Custom logo, Hanuman saffron & emerald color identity, mobile clinic UX, MedicalClinic JSON-LD SEO, and Cloudflare DNS.',
        stack: ['Logo & Brand', 'UI/UX', 'Technical SEO', 'Cloudflare DNS'],
      },
      {
        key: 'finance',
        title: 'Finance & Cash-Flow Dashboard',
        type: 'Live Web App • Vercel',
        summary: 'Strictly typed TypeScript dashboard converting multi-period financial ledgers into KPI cards and cash-flow charts.',
        stack: ['TypeScript', 'Analytics', 'Vercel'],
      },
      {
        key: 'ecommerce',
        title: 'E-Commerce Storefront',
        type: 'Live Web App • Vercel',
        summary: 'Responsive product catalog with category filtering, reactive cart state, and fast mobile checkout.',
        stack: ['E-Commerce', 'Cart State', 'Responsive UI'],
      },
      {
        key: 'inventory',
        title: 'Inventory & Inbound Operations App',
        type: 'Open-Source Vue.js App',
        summary: 'Inbound shipment batch logging, instant multi-field SKU filtering, and automated low-stock alerts.',
        stack: ['Vue.js', 'State Mgmt', 'CRUD'],
      },
    ],
  },
]

const experienceTree = computed(() => (sortOrder.value === 'latest' ? [...rawExperience].reverse() : rawExperience))

const failedLogos = ref<Record<string, boolean>>({})

// All branches start collapsed by default
const expandedNodes = ref<Record<string, boolean>>({
  freelance: false,
  mediamart: false,
  bluemoon: false,
  compassco: false,
})

function toggleNode(id: string) {
  expandedNodes.value[id] = !expandedNodes.value[id]
}

function expandAll() {
  rawExperience.forEach((n) => {
    expandedNodes.value[n.id] = true
  })
}

function collapseAll() {
  rawExperience.forEach((n) => {
    expandedNodes.value[n.id] = false
  })
}

const certifications = [
  {
    title: 'DevOps Pro: Linux, Docker, Kubernetes, CI/CD & IaC Specialization',
    issuer: 'Coursera',
    badge: 'CR',
    accent: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
    issued: 'Issued Dec 2026',
    credentialId: 'EG8FYI63P68F',
    skills: ['Linux', 'Docker', 'Kubernetes', 'CI/CD', 'IaC'],
  },
  {
    title: 'Linux for Beginners: Foundations and Essential Operations',
    issuer: 'KodeKloud',
    badge: 'KK',
    accent: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    issued: 'Issued Nov 2026',
    credentialId: '6ZSIGU8ND846',
    skills: ['Linux', 'File Management', 'Shell Operations'],
  },
  {
    title: 'Creativity, Design Thinking and Innovation for Business',
    issuer: 'Udemy',
    badge: 'UD',
    accent: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
    issued: 'Issued Jul 2026',
    credentialId: 'UC-4c752a9d-f2de-439d-baf0-be4e5b25f1a2',
    skills: ['Design Thinking', 'Creativity', 'Product Strategy'],
  },
]

interface SkillChip {
  name: string
  core?: boolean
}

interface SkillPillar {
  id: string
  num: string
  title: string
  subtitle: string
  badgeClass: string
  dotColor: string
  items: SkillChip[]
}

const skillPillars: SkillPillar[] = [
  {
    id: 'design',
    num: '01',
    title: 'Design, Brand & 3D',
    subtitle: 'Visual identity, product UI systems, marketing collateral & interactive WebGL.',
    badgeClass: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
    dotColor: 'bg-amber-400',
    items: [
      { name: 'Figma', core: true },
      { name: 'UI/UX Prototyping', core: true },
      { name: 'Adobe Photoshop', core: true },
      { name: 'Logo & Brand Identity', core: true },
      { name: 'Adobe Illustrator' },
      { name: 'Canva Brand Kits' },
      { name: 'Three.js / WebGL' },
      { name: 'Design Systems' },
      { name: 'Design Thinking' },
      { name: 'Print & Social Collateral' },
    ],
  },
  {
    id: 'frontend',
    num: '02',
    title: 'Languages & Frontend',
    subtitle: 'Type-safe client architectures, SSR optimization & responsive motion.',
    badgeClass: 'bg-sky-500/10 text-sky-300 border-sky-500/30',
    dotColor: 'bg-sky-400',
    items: [
      { name: 'TypeScript', core: true },
      { name: 'JavaScript (ESNext)', core: true },
      { name: 'React JS', core: true },
      { name: 'Vue.js', core: true },
      { name: 'Nuxt 3', core: true },
      { name: 'Tailwind CSS', core: true },
      { name: 'HTML5 Semantic Markup' },
      { name: 'CSS3 Grid & Flexbox' },
      { name: 'Core Web Vitals' },
    ],
  },
  {
    id: 'backend',
    num: '03',
    title: 'Backend, APIs & Data',
    subtitle: 'Reliable business logic, audit trails, authentication & relational data modeling.',
    badgeClass: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    dotColor: 'bg-emerald-400',
    items: [
      { name: 'Node.js', core: true },
      { name: 'ExpressJS', core: true },
      { name: 'PostgreSQL', core: true },
      { name: 'Supabase', core: true },
      { name: 'REST APIs' },
      { name: 'Role-Based Access (RBAC)' },
      { name: 'ERP & Audit Trails' },
      { name: 'State Management & CRUD' },
    ],
  },
  {
    id: 'devops',
    num: '04',
    title: 'Cloud, DevOps & SEO',
    subtitle: 'Automated pipelines, Linux operations, edge security & search discoverability.',
    badgeClass: 'bg-purple-500/10 text-purple-300 border-purple-500/30',
    dotColor: 'bg-purple-400',
    items: [
      { name: 'AWS', core: true },
      { name: 'Cloudflare DNS & SSL', core: true },
      { name: 'Docker', core: true },
      { name: 'Vercel', core: true },
      { name: 'Kubernetes' },
      { name: 'Jenkins CI/CD' },
      { name: 'Linux & Shell Ops' },
      { name: 'Infrastructure as Code (IaC)' },
      { name: 'Technical SEO & JSON-LD' },
      { name: 'Git & GitHub Actions' },
    ],
  },
]
</script>

<template>
  <div id="page-about" class="page-view">
    <section class="pt-8 sm:pt-16 xl:pt-20 pb-20 xl:pb-28 space-y-16 xl:space-y-24">
      <!-- 1. ABOUT HERO (PORTRAIT ON TOP FOR MOBILE, DETAILS ON LEFT FOR DESKTOP) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 xl:gap-16 items-center pb-14 border-b border-white/[0.07]">
        <div class="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left">
          <div class="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-amber-400">
            <span>About</span>
            <span class="text-zinc-700">&bull;</span>
            <span class="text-zinc-400 normal-case tracking-normal">Bengaluru, IN</span>
          </div>

          <h1 class="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-alabaster leading-[1.16]">
            I bridge visual design and <span class="text-amber-400">full-stack code.</span>
          </h1>

          <div class="mt-6 space-y-3.5 max-w-xl mx-auto lg:mx-0">
            <p class="text-base sm:text-lg text-zinc-200 leading-[1.7] font-medium">
              I’m <strong class="text-alabaster font-semibold">Abhilash S.</strong>, a graphics &amp; web designer and full-stack software developer.
            </p>
            <p class="text-sm sm:text-base text-zinc-400 leading-[1.75] tracking-[0.005em]">
              From brand marks and Figma interfaces to Nuxt, TypeScript, and Cloudflare hosting, I build complete web products end to end without handoff friction.
            </p>
          </div>

          <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-7">
            <button
              type="button"
              class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm transition-colors cursor-pointer"
              @click="emit('navigate', 'contact')"
            >
              Start a Project &rarr;
            </button>
            <button
              type="button"
              class="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-200 text-sm font-medium transition-colors cursor-pointer"
              @click="emit('navigate', 'work')"
            >
              View Work
            </button>
          </div>
        </div>

        <div class="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
          <div class="w-48 h-48 sm:w-60 sm:h-60 rounded-full p-[2px] portrait-ring shadow-2xl">
            <div class="w-full h-full rounded-full bg-[#0A0A0C] overflow-hidden">
              <img src="/abhilash-portrait.jpg" alt="Abhilash S." class="w-full h-full object-cover object-center" />
            </div>
          </div>
        </div>
      </div>

      <!-- 2. ENHANCED FULL SKILLS MATRIX (MOVED TO 2ND SECTION) -->
      <div>
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div class="space-y-1.5">
            <span class="font-mono text-xs uppercase tracking-[0.18em] text-amber-400 block">Capabilities</span>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-alabaster">Skills, Tools &amp; Stack</h2>
            <p class="text-sm text-zinc-400">
              Complete design, full-stack development, database, and DevOps capabilities across shipped work.
            </p>
          </div>
          <span class="font-mono text-xs px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-white/10 text-zinc-300 self-start sm:self-end shrink-0">
            4 Disciplines &bull; Primary tools highlighted
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="pillar in skillPillars"
            :key="pillar.id"
            class="obsidian-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-3">
                <div class="flex items-center gap-2.5">
                  <span
                    :class="[
                      'px-2.5 py-0.5 rounded-md border font-mono text-[11px] font-bold',
                      pillar.badgeClass,
                    ]"
                  >
                    {{ pillar.num }}
                  </span>
                  <h3 class="font-display text-lg sm:text-xl font-bold text-alabaster">{{ pillar.title }}</h3>
                </div>
                <span class="font-mono text-[11px] text-zinc-500 shrink-0">{{ pillar.items.length }} skills</span>
              </div>
              <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">{{ pillar.subtitle }}</p>
            </div>

            <div class="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
              <span
                v-for="skill in pillar.items"
                :key="skill.name"
                :class="[
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs border transition-colors',
                  skill.core
                    ? 'bg-zinc-900/95 text-alabaster border-white/15 shadow-[0_2px_10px_rgba(0,0,0,0.35)]'
                    : 'bg-zinc-950/75 text-zinc-400 border-white/[0.06] hover:text-zinc-200 hover:border-white/15',
                ]"
              >
                <span :class="['w-1.5 h-1.5 rounded-full shrink-0', skill.core ? pillar.dotColor : 'bg-zinc-600']"></span>
                <span>{{ skill.name }}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. INTERACTIVE COLLAPSIBLE EXPERIENCE -> PROJECTS TREE -->
      <div class="pt-12 border-t border-white/[0.07]">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div class="space-y-1.5">
            <span class="font-mono text-xs uppercase tracking-[0.18em] text-amber-400 block">Experience &amp; Projects</span>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-alabaster">Work History &amp; Shipped Work</h2>
            <p class="text-sm text-zinc-400">Select any role below to inspect responsibilities and linked projects.</p>
          </div>

          <div class="flex flex-wrap items-center gap-2 font-mono text-xs shrink-0">
            <button
              type="button"
              class="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-amber-300 cursor-pointer"
              @click="sortOrder = sortOrder === 'latest' ? 'chronological' : 'latest'"
            >
              {{ sortOrder === 'latest' ? 'Order: Latest First' : 'Order: Chronological' }}
            </button>
            <button
              type="button"
              class="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-300 cursor-pointer"
              @click="expandAll"
            >
              Expand All
            </button>
            <button
              type="button"
              class="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-400 hover:text-white cursor-pointer"
              @click="collapseAll"
            >
              Collapse All
            </button>
          </div>
        </div>

        <!-- Aligned Tree Container -->
        <div class="relative pl-5 sm:pl-8 space-y-4 border-l-2 border-white/[0.08]">
          <div v-for="node in experienceTree" :key="node.id" class="relative">
            <!-- Pixel-centered Branch Node Dot -->
            <span
              :class="[
                'absolute -left-[28px] sm:-left-[40px] top-[31px] sm:top-[41px] w-3.5 h-3.5 rounded-full border-2 transition-colors',
                expandedNodes[node.id] ? 'bg-amber-500 border-amber-200 shadow-[0_0_12px_rgba(245,158,11,0.55)]' : 'bg-zinc-950 border-white/30',
              ]"
            ></span>

            <div
              :class="[
                'rounded-2xl border backdrop-blur-md transition-colors overflow-hidden bg-[#101014]/90',
                expandedNodes[node.id] ? 'border-amber-500/35' : 'border-white/[0.07] hover:border-white/20',
              ]"
            >
              <!-- Clickable Company / Role Header -->
              <button
                type="button"
                class="w-full p-4 sm:p-6 text-left flex items-start sm:items-center justify-between gap-3 sm:gap-4 hover:bg-white/[0.02] transition-colors cursor-pointer"
                @click="toggleNode(node.id)"
              >
                <div class="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0">
                  <!-- Uniform-Width Company Logo Container -->
                  <div
                    :class="[
                      'w-14 sm:w-24 h-11 sm:h-12 rounded-xl border border-white/10 flex items-center justify-center shrink-0 overflow-hidden px-2',
                      node.id === 'mediamart' ? 'bg-white' : node.id === 'compassco' ? 'bg-black' : 'bg-zinc-950',
                    ]"
                  >
                    <img
                      v-if="(node.id === 'compassco' || node.id === 'mediamart') && node.faviconUrl && !failedLogos[node.id]"
                      :src="node.faviconUrl"
                      :alt="`${node.company} logo`"
                      class="w-full h-7 sm:h-8 object-contain"
                      @error="failedLogos[node.id] = true"
                    />
                    <div v-else-if="node.id === 'bluemoon'" class="flex items-center gap-1.5">
                      <svg viewBox="0 0 36 36" class="w-5 h-5 shrink-0" fill="none">
                        <path
                          d="M14 7v22m0-11a7 7 0 1 1 0 10"
                          stroke="#FBBF24"
                          stroke-width="2.8"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <circle cx="24" cy="11" r="2.4" fill="#38BDF8" />
                      </svg>
                      <span class="font-display font-bold text-[11px] text-amber-300 tracking-tight hidden sm:inline">Bluemoon</span>
                    </div>
                    <div v-else class="flex items-center justify-center w-full h-full">
                      <img
                        src="/logos/abhiview-logo.png"
                        alt="abhiview"
                        class="w-full h-6 sm:h-7 object-contain"
                      />
                    </div>
                  </div>

                  <div class="space-y-1 min-w-0">
                    <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-xs">
                      <span class="text-amber-400 font-semibold">{{ node.period }}</span>
                      <span class="text-zinc-600">&bull;</span>
                      <span class="text-zinc-200 font-medium">{{ node.company }}</span>
                      <span class="text-zinc-600 hidden sm:inline">&bull;</span>
                      <span class="text-zinc-500 hidden sm:inline">{{ node.location }}</span>
                    </div>
                    <h3 class="font-display text-base sm:text-xl font-semibold text-alabaster leading-snug">
                      {{ node.role }}
                    </h3>
                  </div>
                </div>

                <div class="flex items-center gap-2.5 shrink-0 mt-1 sm:mt-0">
                  <span
                    class="hidden sm:inline-flex px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.07] font-mono text-[11px] text-zinc-300"
                  >
                    {{ node.projects.length > 0 ? `${node.projects.length} ${node.projects.length === 1 ? 'Project' : 'Projects'}` : 'Design Role' }}
                  </span>
                  <span
                    :class="[
                      'w-7 h-7 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center font-mono text-xs transition-transform duration-200',
                      expandedNodes[node.id] ? 'rotate-180 text-amber-400 border-amber-500/40' : 'text-zinc-400',
                    ]"
                  >
                    &#9662;
                  </span>
                </div>
              </button>

              <!-- Collapsible Branch Body -->
              <div v-if="expandedNodes[node.id]" class="px-4 sm:px-6 pb-6 pt-4 border-t border-white/[0.06] space-y-5">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p class="text-sm text-zinc-400 leading-relaxed max-w-2xl">{{ node.summary }}</p>
                  <a
                    v-if="node.companyUrl"
                    :href="node.companyUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-mono text-xs text-sky-400 hover:text-sky-300 shrink-0"
                  >
                    Visit {{ node.company }} &nearr;
                  </a>
                </div>

                <ul class="space-y-2 text-xs sm:text-sm text-zinc-300">
                  <li v-for="hl in node.highlights" :key="hl" class="flex items-start gap-2.5">
                    <span class="text-amber-400 mt-0.5">&#10003;</span>
                    <span>{{ hl }}</span>
                  </li>
                </ul>

                <!-- Deliverable Scope Tags -->
                <div v-if="node.deliverableTags && node.deliverableTags.length > 0" class="pl-4 sm:pl-6 border-l border-amber-500/30 space-y-2">
                  <div class="font-mono text-[10px] uppercase tracking-wider text-amber-400">Core Deliverables</div>
                  <div class="flex flex-wrap gap-2">
                    <span
                      v-for="tag in node.deliverableTags"
                      :key="tag"
                      class="px-3 py-1 rounded-lg bg-zinc-950/90 border border-white/[0.07] font-mono text-xs text-zinc-300"
                    >
                      {{ tag }}
                    </span>
                  </div>
                </div>

                <!-- Nested Child Project Leaves -->
                <div v-if="node.projects.length > 0" class="pl-4 sm:pl-6 border-l border-amber-500/30 space-y-3">
                  <div class="font-mono text-[10px] uppercase tracking-wider text-amber-400">Associated Projects</div>

                  <div
                    v-for="proj in node.projects"
                    :key="proj.key"
                    class="relative p-4 rounded-xl bg-zinc-950/85 border border-white/[0.07] hover:border-amber-500/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <span class="absolute -left-4 sm:-left-6 top-1/2 w-4 sm:w-6 h-[1px] bg-amber-500/30"></span>

                    <div class="space-y-1.5">
                      <div class="font-mono text-[10px] text-sky-400">{{ proj.type }}</div>
                      <div class="font-display font-semibold text-base text-alabaster">{{ proj.title }}</div>
                      <p class="text-xs text-zinc-400 leading-relaxed max-w-xl">{{ proj.summary }}</p>
                      <div class="flex flex-wrap gap-1.5 pt-1">
                        <span
                          v-for="tag in proj.stack"
                          :key="tag"
                          class="px-2 py-0.5 rounded bg-white/[0.04] font-mono text-[10px] text-zinc-300"
                        >
                          {{ tag }}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      class="px-4 py-2 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-400 hover:text-zinc-950 border border-amber-500/30 font-mono text-xs font-semibold transition-colors shrink-0 self-start sm:self-center cursor-pointer"
                      @click="emit('openProject', proj.key)"
                    >
                      Open Case Study &rarr;
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. LICENSES & CERTIFICATIONS -->
      <div class="pt-12 border-t border-white/[0.07]">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div class="space-y-1.5">
            <span class="font-mono text-xs uppercase tracking-[0.18em] text-amber-400 block">Certifications</span>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-alabaster">Licenses &amp; Credentials</h2>
          </div>
          <a
            href="https://www.linkedin.com/in/abhilash-s-b742b4189"
            target="_blank"
            rel="noopener noreferrer"
            class="font-mono text-xs text-amber-400 hover:underline self-start sm:self-end"
          >
            Verify on LinkedIn &nearr;
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <div
            v-for="cert in certifications"
            :key="cert.credentialId"
            class="obsidian-card rounded-2xl p-6 flex flex-col justify-between gap-5"
          >
            <div class="space-y-4">
              <div class="flex items-center justify-between gap-3">
                <span :class="['w-10 h-10 rounded-xl border flex items-center justify-center font-mono text-xs font-bold shrink-0', cert.accent]">
                  {{ cert.badge }}
                </span>
                <span class="font-mono text-[11px] text-zinc-400">{{ cert.issued }}</span>
              </div>

              <div class="space-y-1.5">
                <h3 class="font-display text-base font-bold text-alabaster leading-snug">{{ cert.title }}</h3>
                <div class="font-mono text-xs text-zinc-400">{{ cert.issuer }}</div>
              </div>
            </div>

            <div class="space-y-3 pt-4 border-t border-white/[0.06]">
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="skill in cert.skills"
                  :key="skill"
                  class="px-2 py-0.5 rounded bg-white/[0.04] font-mono text-[10px] text-zinc-300 border border-white/[0.05]"
                >
                  {{ skill }}
                </span>
              </div>
              <div class="font-mono text-[10px] text-zinc-500 truncate" :title="cert.credentialId">
                ID: {{ cert.credentialId }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
