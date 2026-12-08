<script setup lang="ts">
import type { PageId } from './SiteHeader.vue'

const emit = defineEmits<{
  (e: 'navigate', pageId: PageId): void
  (e: 'choosePlan', planName: string, scopeLabel?: string): void
}>()

interface PlanCompareRow {
  feature: string
  launchpad: string
  growth: string
  sovereign: string
  revamp: string
  accentGrowth?: boolean
  accentSovereign?: boolean
  monoRow?: boolean
}

const planRows: PlanCompareRow[] = [
  {
    feature: 'Best Suited For',
    launchpad: 'Clinics, creators & local businesses',
    growth: 'Scaling brands & lead engines',
    sovereign: 'Teams wanting 100% ownership',
    revamp: 'Existing live sites needing updates',
  },
  {
    feature: 'Design & Brand',
    launchpad: 'Clean template-style layout',
    growth: '✓ Custom UI/UX, Logo & Brand',
    sovereign: '✓ Custom UI/UX, Logo & Brand',
    revamp: 'UI refresh & layout polish',
    accentGrowth: true,
    accentSovereign: true,
  },
  {
    feature: 'Maintenance & Edits',
    launchpad: 'Routine fixes & backups',
    growth: 'Priority updates & new sections',
    sovereign: 'Optional Care Lite add-on',
    revamp: 'Content, banner & page updates',
  },
  {
    feature: 'SEO & Analytics',
    launchpad: 'Foundational on-page SEO',
    growth: 'Deep schema SEO + monthly reports',
    sovereign: 'Launch SEO & schema handover',
    revamp: 'Speed & Core Web Vitals cleanup',
    accentGrowth: true,
  },
  {
    feature: 'Hosting, SSL & DNS',
    launchpad: 'Managed hosting included',
    growth: 'Full hosting & Cloudflare DNS',
    sovereign: 'Deployed to your own accounts',
    revamp: 'Runs on your existing host',
  },
  {
    feature: 'Code & Repo Access',
    launchpad: 'Managed service',
    growth: 'Managed service',
    sovereign: '✓ 100% Transferred (Git + Figma)',
    revamp: 'Updated directly in your repo',
    accentSovereign: true,
  },
  {
    feature: 'Direct Designer + Dev',
    launchpad: '✓ Direct access (zero middlemen)',
    growth: '✓ Direct access (zero middlemen)',
    sovereign: '✓ Direct access (zero middlemen)',
    revamp: '✓ Direct access (zero middlemen)',
  },
  {
    feature: 'Commerce, ERP & Apps',
    launchpad: 'Add via custom scope',
    growth: 'Add via custom scope',
    sovereign: 'Add via custom scope',
    revamp: 'Feature upgrades scoped clearly',
    monoRow: true,
  },
]

const directBenefits = [
  {
    label: 'Direct Execution',
    title: 'Zero agency middlemen',
    detail: 'You talk straight to the person designing Figma screens, writing TypeScript, and shipping to cloud.',
  },
  {
    label: 'Pricing Clarity',
    title: 'Quotes from ₹10,000',
    detail: 'Scoped transparently before kickoff—no vague hourly padding or surprise post-launch retainers.',
  },
  {
    label: 'Zero Lock-In',
    title: 'Full ownership option',
    detail: 'Stay hands-off on LaunchPad/Growth Engine or own every repo and asset outright on Sovereign Build.',
  },
]
</script>

<template>
  <div id="page-compare" class="page-view">
    <section class="pt-6 sm:pt-14 pb-16 sm:pb-20 space-y-8 sm:space-y-12">
      <!-- Compact Editorial Header -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
        <div class="max-w-2xl space-y-2">
          <span class="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block">
            Compare Plans
          </span>
          <h1 class="font-display text-3xl sm:text-5xl font-bold tracking-tight text-alabaster leading-[1.12]">
            Compare every plan side-by-side.
          </h1>
          <p class="text-sm text-zinc-400">
            One column-wise breakdown across <strong class="text-zinc-200">LaunchPad</strong>, <strong class="text-amber-300">Growth Engine</strong>, <strong class="text-sky-300">Sovereign Build</strong>, and <strong class="text-emerald-300">Revamp &amp; Updates</strong>.
          </p>
        </div>

        <div class="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
          <span class="px-3.5 py-2 rounded-xl sm:rounded-full bg-amber-500/10 border border-amber-500/35 font-mono text-[11px] sm:text-xs text-amber-300 font-semibold text-center">
            From &#8377;10,000
          </span>
          <button
            type="button"
            class="px-3.5 py-2 rounded-xl sm:rounded-full bg-zinc-900 border border-white/10 font-mono text-[11px] sm:text-xs text-zinc-300 hover:text-amber-400 transition-colors cursor-pointer text-center"
            @click="emit('navigate', 'plans')"
          >
            View Plan Cards &rarr;
          </button>
        </div>
      </div>

      <!-- Mobile Horizontal Scroll Hint -->
      <div class="md:hidden flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#111118] border border-white/[0.08] font-mono text-[11px] text-zinc-400">
        <span>Pinned column on left</span>
        <span class="text-amber-400">&larr; Swipe columns &rarr;</span>
      </div>

      <!-- Unified Single Column-Wise Comparison Matrix (Sticky Left Column across ALL viewports) -->
      <div class="rounded-3xl bg-[#0D0D13] border border-white/[0.09] shadow-2xl overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full min-w-[780px] text-left border-collapse">
            <thead>
              <tr class="border-b border-white/[0.09] bg-white/[0.02]">
                <th class="sticky left-0 z-20 w-[150px] sm:w-[220px] py-4 sm:py-5 px-4 sm:px-6 bg-[#0D0D13] border-r border-white/[0.08] font-mono text-[11px] sm:text-xs uppercase tracking-widest text-zinc-400 align-bottom">
                  Deliverable
                </th>
                <th class="min-w-[155px] py-4 sm:py-5 px-4 font-display text-sm font-bold text-alabaster align-bottom">
                  LaunchPad
                  <span class="block font-mono text-[11px] font-normal text-zinc-400 mt-0.5">Template-Style</span>
                </th>
                <th class="min-w-[168px] py-4 sm:py-5 px-4 font-display text-sm font-bold text-amber-400 bg-amber-500/[0.07] border-x border-amber-500/20 align-bottom">
                  <span class="inline-block font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500 text-zinc-950 font-bold mb-1.5">
                    Most Requested
                  </span>
                  <span class="block">Growth Engine</span>
                  <span class="block font-mono text-[11px] font-normal text-zinc-300 mt-0.5">Custom + Full Care</span>
                </th>
                <th class="min-w-[165px] py-4 sm:py-5 px-4 font-display text-sm font-bold text-sky-400 align-bottom">
                  Sovereign Build
                  <span class="block font-mono text-[11px] font-normal text-zinc-400 mt-0.5">100% Ownership</span>
                </th>
                <th class="min-w-[165px] py-4 sm:py-5 px-4 font-display text-sm font-bold text-emerald-400 align-bottom">
                  Revamp &amp; Updates
                  <span class="block font-mono text-[11px] font-normal text-zinc-400 mt-0.5">Existing Websites</span>
                </th>
              </tr>
            </thead>

            <tbody class="divide-y divide-white/[0.06] text-xs sm:text-sm">
              <tr v-for="row in planRows" :key="row.feature" class="hover:bg-white/[0.015] transition-colors">
                <td class="sticky left-0 z-10 py-3.5 sm:py-4 px-4 sm:px-6 bg-[#0D0D13] border-r border-white/[0.08] font-medium text-alabaster leading-snug">
                  {{ row.feature }}
                </td>
                <td
                  class="py-3.5 sm:py-4 px-4 leading-relaxed"
                  :class="row.monoRow ? 'font-mono text-[11px] sm:text-xs text-zinc-400' : 'text-zinc-300'"
                >
                  {{ row.launchpad }}
                </td>
                <td
                  class="py-3.5 sm:py-4 px-4 bg-amber-500/[0.04] border-x border-amber-500/15 leading-relaxed"
                  :class="[
                    row.accentGrowth ? 'text-amber-300 font-medium' : 'text-alabaster',
                    row.monoRow ? 'font-mono text-[11px] sm:text-xs text-zinc-300' : '',
                  ]"
                >
                  {{ row.growth }}
                </td>
                <td
                  class="py-3.5 sm:py-4 px-4 leading-relaxed"
                  :class="[
                    row.accentSovereign ? 'text-sky-300 font-medium' : 'text-zinc-300',
                    row.monoRow ? 'font-mono text-[11px] sm:text-xs text-zinc-400' : '',
                  ]"
                >
                  {{ row.sovereign }}
                </td>
                <td
                  class="py-3.5 sm:py-4 px-4 leading-relaxed"
                  :class="row.monoRow ? 'font-mono text-[11px] sm:text-xs text-zinc-400' : 'text-zinc-300'"
                >
                  {{ row.revamp }}
                </td>
              </tr>

              <!-- Action Row: Quote Button Directly Under Each Plan Column -->
              <tr class="bg-white/[0.02]">
                <td class="sticky left-0 z-10 py-4 sm:py-5 px-4 sm:px-6 bg-[#101018] border-r border-white/[0.08] font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Start Quote
                </td>
                <td class="py-4 sm:py-5 px-4">
                  <button
                    type="button"
                    class="w-full py-2.5 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/15 text-xs font-semibold text-alabaster cursor-pointer transition-colors"
                    @click="emit('choosePlan', 'LaunchPad', 'Template-Style Managed Website')"
                  >
                    Quote LaunchPad
                  </button>
                </td>
                <td class="py-4 sm:py-5 px-4 bg-amber-500/[0.05] border-x border-amber-500/20">
                  <button
                    type="button"
                    class="w-full py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-xs font-bold text-zinc-950 cursor-pointer transition-colors"
                    @click="emit('choosePlan', 'Growth Engine', 'Custom Brand, UI/UX, Deep SEO & Full Care')"
                  >
                    Quote Growth Engine
                  </button>
                </td>
                <td class="py-4 sm:py-5 px-4">
                  <button
                    type="button"
                    class="w-full py-2.5 px-3 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/40 text-xs font-semibold text-sky-200 cursor-pointer transition-colors"
                    @click="emit('choosePlan', 'Sovereign Build', 'Custom Build & Full Code Handover')"
                  >
                    Quote Sovereign
                  </button>
                </td>
                <td class="py-4 sm:py-5 px-4">
                  <button
                    type="button"
                    class="w-full py-2.5 px-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/45 text-xs font-semibold text-emerald-200 cursor-pointer transition-colors"
                    @click="emit('choosePlan', 'Revamp & Updates', 'Existing Site Redesign & Content Updates')"
                  >
                    Quote Revamp
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Compact Differentiators Strip (Replaces redundant 2nd comparison table) -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div
          v-for="item in directBenefits"
          :key="item.label"
          class="rounded-2xl bg-[#101016]/90 border border-white/[0.07] p-5 space-y-1.5"
        >
          <span class="font-mono text-[10px] uppercase tracking-wider text-amber-400 block">{{ item.label }}</span>
          <h2 class="font-display text-base font-bold text-alabaster">{{ item.title }}</h2>
          <p class="text-xs text-zinc-400 leading-relaxed">{{ item.detail }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
