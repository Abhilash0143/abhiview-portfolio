<script setup lang="ts">
import { computed, ref } from 'vue'
import type { PageId } from './SiteHeader.vue'

const emit = defineEmits<{
  (e: 'navigate', pageId: PageId): void
  (e: 'selectService', serviceName: string): void
}>()

interface ServiceTrack {
  id: string
  num: string
  title: string
  turnaround: string
  bestPlan: string
  shortDesc: string
  description: string
  deliverables: string[]
  tools: string[]
  accent: 'amber' | 'sky' | 'emerald'
}

const services: ServiceTrack[] = [
  {
    id: 'uiux',
    num: '01',
    title: 'UI/UX Design',
    turnaround: '4–7 Days',
    bestPlan: 'Growth Engine / Sovereign Build',
    shortDesc: 'User flows, wireframes, and interactive Figma prototypes built around clarity.',
    description:
      'Every product starts with clear navigation and purposeful layout hierarchy. I map user journeys, structure mobile-first screens, and build clickable Figma prototypes before a single line of code is written.',
    deliverables: [
      'User journey mapping & sitemap structure',
      'Low- and high-fidelity Figma wireframes',
      'Reusable UI component & spacing tokens',
      'Mobile-first & desktop responsive specs',
    ],
    tools: ['Figma', 'FigJam', 'Design Systems', 'Prototyping'],
    accent: 'amber',
  },
  {
    id: 'logo',
    num: '02',
    title: 'Logo & Brand Identity',
    turnaround: '3–5 Days',
    bestPlan: 'Growth Engine / Sovereign Build',
    shortDesc: 'Custom vector marks, color palettes, typography, and launch-ready visual assets.',
    description:
      'Original brand marks rooted in what your business stands for. From vector icon geometry and meaningful color psychology to social media kits, every asset is crisp across print and web.',
    deliverables: [
      '2–3 original logo concepts with vector SVG/PNG',
      'Color psychology & typography pairing guide',
      'Favicon, OpenGraph & social media kit',
      'Marketing banners & print-ready collateral',
    ],
    tools: ['Photoshop', 'Canva', 'Illustrator', 'Figma'],
    accent: 'sky',
  },
  {
    id: 'webdesign',
    num: '03',
    title: 'Website Design',
    turnaround: '5–8 Days',
    bestPlan: 'LaunchPad (Template-Style) or Growth Engine (Custom)',
    shortDesc: 'Editorial layouts, clear calls to action, and smooth motion across every viewport.',
    description:
      'Whether you need a streamlined template-style site via LaunchPad or a fully custom design system, pages are structured so visitors understand what you offer and contact you in seconds.',
    deliverables: [
      'Landing, service, plan comparison & contact screens',
      'Subtle hover & scroll motion specs',
      'Dark or light visual polish & contrast checks',
      'Copy hierarchy & conversion flow cleanup',
    ],
    tools: ['Figma', 'Tailwind CSS', 'Photoshop', 'Canva'],
    accent: 'amber',
  },
  {
    id: 'dev',
    num: '04',
    title: 'Website & App Development',
    turnaround: '1–3 Weeks',
    bestPlan: 'Growth Engine / Sovereign Build / Commerce & Apps',
    shortDesc: 'Full-stack React, Vue/Nuxt, ExpressJS, PostgreSQL & cloud deployments.',
    description:
      'Production-ready websites, e-commerce storefronts, and internal dashboards engineered with clean TypeScript, relational databases, and automated cloud infrastructure.',
    deliverables: [
      'React JS, Vue / Nuxt 3 & TypeScript frontend',
      'ExpressJS APIs, PostgreSQL & Supabase backends',
      'Technical SEO, JSON-LD schema & Core Web Vitals',
      'AWS, Vercel, Docker & Jenkins CI/CD deployment',
    ],
    tools: ['React JS', 'Vue / Nuxt', 'ExpressJS', 'PostgreSQL', 'Supabase', 'AWS', 'Jenkins'],
    accent: 'sky',
  },
  {
    id: 'revamp',
    num: '05',
    title: 'Website Revamp & Care',
    turnaround: '2–5 Days',
    bestPlan: 'Revamp & Updates / Care Lite',
    shortDesc: 'Redesign existing websites, update content/banners, fix mobile bugs & handle hosting.',
    description:
      'Already live with an outdated site or needing ongoing changes? I modernize existing layouts, swap copy or product visuals, repair responsive bugs, and manage SSL, DNS, and backups cleanly.',
    deliverables: [
      'UI refresh & mobile responsiveness fixes',
      'Regular content, product & banner updates',
      'Page-speed cleanup & Core Web Vitals tuning',
      'Cloudflare DNS, SSL security & routine backups',
    ],
    tools: ['Cloudflare', 'HTML / CSS / JS', 'React / Vue', 'Technical SEO'],
    accent: 'emerald',
  },
]

const activeIdx = ref(0)
const activeService = computed(() => services[activeIdx.value])

const workflowSteps = [
  {
    step: '01',
    title: 'Discovery & Scope',
    desc: 'Align on goals, page structure, and whether a template-style launch, custom build, or site revamp fits best.',
  },
  {
    step: '02',
    title: 'Design & Identity',
    desc: 'Review wireframes, typography, and brand graphics early before full development begins.',
  },
  {
    step: '03',
    title: 'Build & QA',
    desc: 'Develop responsive frontend and backend logic with live staging links and mobile device testing.',
  },
  {
    step: '04',
    title: 'Launch & Upkeep',
    desc: 'Configure domain, SSL, and search indexing, then hand over the repo cleanly or continue ongoing care.',
  },
]
</script>

<template>
  <div id="page-services" class="page-view">
    <section class="pt-12 sm:pt-16 pb-24 space-y-16">
      <!-- Top Editorial Header -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/[0.07]">
        <div class="max-w-2xl space-y-3">
          <span class="font-mono text-xs uppercase tracking-[0.18em] text-amber-400 block">Services</span>
          <h1 class="font-display text-3xl sm:text-5xl font-bold tracking-tight text-alabaster leading-[1.08]">
            Design, build, and keep it running.
          </h1>
          <p class="text-sm sm:text-base text-zinc-400 leading-relaxed">
            From brand marks and UI/UX to full-stack web applications, website revamps, and cloud hosting. One person owning the whole workflow cleanly.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 self-start lg:self-end shrink-0">
          <span class="px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/35 font-mono text-xs text-amber-300 font-semibold">
            Starting at just &#8377;10,000
          </span>
          <button
            type="button"
            class="px-4 py-2 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-white/10 font-mono text-xs text-zinc-200 hover:text-amber-400 transition-colors cursor-pointer"
            @click="emit('navigate', 'plans')"
          >
            View Plans &rarr;
          </button>
        </div>
      </div>

      <!-- Interactive Service Explorer (Left Track List + Right Deep Blueprint) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <!-- Left Column: Selectable Service Tracks -->
        <div class="lg:col-span-5 space-y-3">
          <button
            v-for="(svc, idx) in services"
            :key="svc.id"
            type="button"
            :class="[
              'w-full text-left p-5 rounded-2xl border transition-all cursor-pointer group',
              activeIdx === idx
                ? 'bg-[#13131A] border-amber-500/50 shadow-[0_12px_30px_-15px_rgba(245,158,11,0.3)]'
                : 'bg-[#0E0E13]/85 border-white/[0.07] hover:border-white/20',
            ]"
            @click="activeIdx = idx"
          >
            <div class="flex items-center justify-between gap-3 mb-1.5">
              <div class="flex items-center gap-2.5">
                <span
                  :class="[
                    'font-mono text-xs font-bold',
                    activeIdx === idx ? 'text-amber-400' : 'text-zinc-500 group-hover:text-zinc-300',
                  ]"
                >
                  {{ svc.num }}
                </span>
                <h2 class="font-display text-base sm:text-lg font-bold text-alabaster">
                  {{ svc.title }}
                </h2>
              </div>
              <span class="font-mono text-[11px] text-zinc-400 shrink-0">{{ svc.turnaround }}</span>
            </div>
            <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed pl-6">
              {{ svc.shortDesc }}
            </p>
          </button>
        </div>

        <!-- Right Column: Sticky Active Service Detail Card -->
        <div class="lg:col-span-7 lg:sticky lg:top-24">
          <div class="obsidian-card rounded-3xl p-6 sm:p-9 space-y-7">
            <!-- Header & Plan Match -->
            <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-white/[0.07]">
              <div class="space-y-2">
                <span
                  :class="[
                    'inline-flex items-center px-2.5 py-1 rounded-md font-mono text-[11px] uppercase tracking-wider border',
                    activeService.accent === 'emerald'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : activeService.accent === 'sky'
                        ? 'bg-sky-500/10 border-sky-400/30 text-sky-300'
                        : 'bg-amber-500/10 border-amber-500/30 text-amber-300',
                  ]"
                >
                  Track {{ activeService.num }} &bull; {{ activeService.turnaround }}
                </span>
                <h2 class="font-display text-2xl sm:text-3xl font-bold text-alabaster">
                  {{ activeService.title }}
                </h2>
              </div>

              <div class="px-3.5 py-2 rounded-xl bg-zinc-950/90 border border-white/[0.07] shrink-0">
                <span class="font-mono text-[10px] uppercase text-zinc-500 block">Matched Plan</span>
                <span class="font-mono text-xs text-zinc-200">{{ activeService.bestPlan }}</span>
              </div>
            </div>

            <!-- Overview -->
            <p class="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {{ activeService.description }}
            </p>

            <!-- Deliverables List -->
            <div class="space-y-3">
              <span class="font-mono text-[11px] uppercase tracking-wider text-zinc-500 block">Included Deliverables</span>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-zinc-200">
                <li
                  v-for="item in activeService.deliverables"
                  :key="item"
                  class="p-3.5 rounded-xl bg-zinc-950/85 border border-white/[0.06] flex items-start gap-2.5"
                >
                  <span
                    :class="[
                      'mt-0.5 shrink-0',
                      activeService.accent === 'emerald'
                        ? 'text-emerald-400'
                        : activeService.accent === 'sky'
                          ? 'text-sky-400'
                          : 'text-amber-400',
                    ]"
                  >
                    &#10003;
                  </span>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>

            <!-- Tools Used -->
            <div class="space-y-2.5 pt-2">
              <span class="font-mono text-[11px] uppercase tracking-wider text-zinc-500 block">Tools &amp; Stack Used</span>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tool in activeService.tools"
                  :key="tool"
                  class="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.07] font-mono text-xs text-zinc-200"
                >
                  {{ tool }}
                </span>
              </div>
            </div>

            <!-- Bottom Actions -->
            <div class="pt-5 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <button
                type="button"
                class="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm transition-colors cursor-pointer"
                @click="emit('selectService', activeService.title)"
              >
                Quote {{ activeService.title }} &rarr;
              </button>

              <button
                type="button"
                class="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 font-mono text-xs text-zinc-300 hover:text-amber-400 transition-colors cursor-pointer"
                @click="emit('navigate', 'compare')"
              >
                Compare All Plans &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- How Every Project Moves From Idea to Live -->
      <div class="pt-12 border-t border-white/[0.07]">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div class="space-y-1.5">
            <span class="font-mono text-xs uppercase tracking-[0.18em] text-amber-400 block">Workflow</span>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-alabaster">From First Call to Production</h2>
          </div>
          <button
            type="button"
            class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs transition-colors cursor-pointer self-start sm:self-end"
            @click="emit('navigate', 'plans')"
          >
            See Plans &rarr;
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div
            v-for="step in workflowSteps"
            :key="step.step"
            class="rounded-2xl bg-[#101014]/90 border border-white/[0.07] p-6 space-y-2.5"
          >
            <div class="font-mono text-xs font-semibold text-amber-400">{{ step.step }}</div>
            <h3 class="font-display text-base font-bold text-alabaster">{{ step.title }}</h3>
            <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
