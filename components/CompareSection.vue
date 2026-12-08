<script setup lang="ts">
import type { PageId } from './SiteHeader.vue'

const emit = defineEmits<{
  (e: 'navigate', pageId: PageId): void
  (e: 'choosePlan', planName: string, scopeLabel?: string): void
}>()

const planRows = [
  {
    feature: 'Best Suited For',
    launchpad: 'Clinics, Creators & Local Brands',
    growth: 'Scaling Businesses & Lead Engines',
    sovereign: 'Teams Seeking 100% Ownership',
    revamp: 'Existing Sites Needing Refresh or Updates',
  },
  {
    feature: 'Design & Layout Approach',
    launchpad: 'Clean Template-Style Build',
    growth: '✓ Custom UI/UX, Logo & Brand',
    sovereign: '✓ Custom UI/UX, Logo & Brand',
    revamp: 'UI Refresh & Layout Modernization',
    highlightCustom: true,
  },
  {
    feature: 'Ongoing Maintenance & Updates',
    launchpad: 'Routine Fixes & Backups',
    growth: 'Priority Updates & Optimization',
    sovereign: 'Optional Care Lite Add-On',
    revamp: 'Content, Banner & Page Updation',
  },
  {
    feature: 'SEO & Performance Reports',
    launchpad: 'Foundational On-Page SEO',
    growth: 'Deep Technical SEO + Monthly Reports',
    sovereign: 'Launch SEO & Schema Handover',
    revamp: 'SEO Audit & Core Web Vitals Polish',
    highlightGrowth: 'text-amber-400 font-medium',
  },
  {
    feature: 'Hosting, SSL & DNS Setup',
    launchpad: 'Managed Hosting Included',
    growth: 'Full Hosting & Cloudflare DNS Care',
    sovereign: 'Deployed to Client-Owned Accounts',
    revamp: 'Works on Your Existing Host',
  },
  {
    feature: 'Source Code & Git Repo Ownership',
    launchpad: 'Managed Service',
    growth: 'Managed Service',
    sovereign: '✓ 100% Transferred to Client',
    revamp: 'Updated Directly in Your Repo / Host',
    highlightSovereign: 'text-sky-400 font-medium',
  },
  {
    feature: 'E-Commerce, ERP & Custom Apps',
    launchpad: 'Add via Bespoke Scope',
    growth: 'Add via Bespoke Scope',
    sovereign: 'Add via Bespoke Scope',
    revamp: 'Feature Upgrades Scoped Clearly',
    monoRow: true,
  },
]

const vsRows = [
  {
    criteria: 'Communication',
    me: 'Direct with the designer & engineer',
    agency: 'Slow account manager middlemen',
    freelancer: 'Direct, often inconsistent',
    agencyDim: true,
  },
  {
    criteria: 'Design + Code + Branding',
    me: 'Template-style LaunchPad or full bespoke UI/UX, Logo & Code',
    agency: 'High cost add-ons for logo or custom apps',
    freelancer: 'Rigid one-size-fits-all templates',
    freelancerDim: true,
  },
  {
    criteria: 'Pricing Clarity',
    me: 'Transparent scope quotes starting at just ₹10,000',
    agency: 'Opaque retainers & hidden overages',
    freelancer: 'Unpredictable hourly billing',
    freelancerDim: true,
  },
  {
    criteria: 'Client Ownership Option',
    me: 'Sovereign Build handover with zero lock-in anytime',
    agency: 'Vendor lock-in & high buyouts',
    freelancer: 'Messy handoffs without docs',
    highlightMe: true,
    agencyDim: true,
  },
]
</script>

<template>
  <div id="page-compare" class="page-view">
    <section class="pt-14 pb-20 space-y-20">
      <!-- Part A: Engagement Plan Comparison Matrix -->
      <div>
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <span class="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block mb-2.5">
              04 / Compare Engagement Plans
            </span>
            <h1 class="font-display text-3xl sm:text-5xl font-bold tracking-tight text-alabaster mb-2">
              Which plan fits your roadmap?
            </h1>
            <p class="text-sm text-zinc-400 max-w-2xl">
              Compare deliverables across <strong class="text-zinc-200">LaunchPad</strong>, <strong class="text-amber-300">Growth Engine</strong>, <strong class="text-sky-300">Sovereign Build</strong>, and <strong class="text-emerald-300">Revamp &amp; Updates</strong> before requesting your quote.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <span class="px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/35 font-mono text-xs text-amber-300 font-semibold">
              Starting at just &#8377;10,000
            </span>
            <button
              type="button"
              class="font-mono text-xs text-amber-400 hover:underline cursor-pointer"
              @click="emit('navigate', 'plans')"
            >
              View Plan Cards &rarr;
            </button>
          </div>
        </div>

        <!-- Mobile Card Comparison -->
        <div class="md:hidden space-y-5">
          <div
            v-for="row in planRows"
            :key="row.feature"
            class="obsidian-card rounded-2xl p-4 space-y-3"
          >
            <div class="text-sm font-semibold text-alabaster border-b border-white/[0.06] pb-2">
              {{ row.feature }}
            </div>
            <div class="grid grid-cols-1 gap-2 text-xs">
              <div class="flex items-center justify-between gap-3 py-1">
                <span class="font-mono text-[11px] text-zinc-400 uppercase shrink-0">LaunchPad</span>
                <span class="text-right" :class="[row.monoRow ? 'font-mono text-zinc-400' : 'text-zinc-300']">
                  {{ row.launchpad }}
                </span>
              </div>
              <div class="flex items-center justify-between gap-3 py-1.5 px-2.5 rounded-lg bg-amber-500/[0.06] border border-amber-500/20">
                <span class="font-mono text-[11px] text-amber-400 uppercase font-semibold shrink-0">Growth Engine</span>
                <span
                  class="text-right"
                  :class="[
                    row.highlightGrowth || (row.highlightCustom ? 'text-emerald-400 font-medium' : 'text-alabaster font-medium'),
                    row.monoRow ? 'font-mono text-zinc-300' : '',
                  ]"
                >
                  {{ row.growth }}
                </span>
              </div>
              <div class="flex items-center justify-between gap-3 py-1">
                <span class="font-mono text-[11px] text-sky-400 uppercase shrink-0">Sovereign Build</span>
                <span
                  class="text-right"
                  :class="[
                    row.highlightSovereign || (row.highlightCustom ? 'text-emerald-400 font-medium' : 'text-zinc-300'),
                    row.monoRow ? 'font-mono text-zinc-400' : '',
                  ]"
                >
                  {{ row.sovereign }}
                </span>
              </div>
              <div class="flex items-center justify-between gap-3 py-1">
                <span class="font-mono text-[11px] text-emerald-400 uppercase shrink-0">Revamp &amp; Updates</span>
                <span class="text-right" :class="[row.monoRow ? 'font-mono text-zinc-400' : 'text-zinc-300']">
                  {{ row.revamp }}
                </span>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            <button
              type="button"
              class="w-full py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/15 text-xs font-semibold text-alabaster cursor-pointer"
              @click="emit('choosePlan', 'LaunchPad', 'Template-Style Managed Website')"
            >
              Quote LaunchPad &rarr;
            </button>
            <button
              type="button"
              class="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-xs font-semibold text-zinc-950 cursor-pointer"
              @click="emit('choosePlan', 'Growth Engine', 'Custom Brand, UI/UX, Deep SEO & Full Care')"
            >
              Quote Growth Engine &rarr;
            </button>
            <button
              type="button"
              class="w-full py-3 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/40 text-xs font-semibold text-sky-200 cursor-pointer"
              @click="emit('choosePlan', 'Sovereign Build', 'Custom Build & Full Code Handover')"
            >
              Quote Sovereign Build &rarr;
            </button>
            <button
              type="button"
              class="w-full py-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/45 text-xs font-semibold text-emerald-200 cursor-pointer"
              @click="emit('choosePlan', 'Revamp & Updates', 'Existing Site Redesign & Content Updates')"
            >
              Quote Revamp &amp; Updates &rarr;
            </button>
          </div>
        </div>

        <!-- Desktop Matrix Table -->
        <div class="hidden md:block obsidian-card rounded-3xl overflow-hidden overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr class="border-b border-white/[0.08] bg-white/[0.02]">
                <th class="py-5 px-6 font-mono text-xs uppercase tracking-widest text-zinc-400 w-[24%]">Deliverable</th>
                <th class="py-5 px-4 font-display text-sm font-bold text-alabaster w-[19%]">
                  LaunchPad
                  <span class="block font-mono text-[11px] font-normal text-zinc-400 mt-0.5">Template-Style</span>
                </th>
                <th class="py-5 px-4 font-display text-sm font-bold text-amber-400 bg-amber-500/[0.06] w-[19%]">
                  Growth Engine
                  <span class="block font-mono text-[11px] font-normal text-zinc-300 mt-0.5">Custom + Full Care</span>
                </th>
                <th class="py-5 px-4 font-display text-sm font-bold text-sky-400 w-[19%]">
                  Sovereign Build
                  <span class="block font-mono text-[11px] font-normal text-zinc-400 mt-0.5">100% Ownership</span>
                </th>
                <th class="py-5 px-4 font-display text-sm font-bold text-emerald-400 w-[19%]">
                  Revamp &amp; Updates
                  <span class="block font-mono text-[11px] font-normal text-zinc-400 mt-0.5">Existing Websites</span>
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/[0.06] text-sm">
              <tr v-for="row in planRows" :key="row.feature">
                <td class="py-4 px-6 font-medium text-alabaster">{{ row.feature }}</td>
                <td class="py-4 px-4 text-xs sm:text-sm" :class="row.monoRow ? 'font-mono text-xs text-zinc-400' : 'text-zinc-300'">
                  {{ row.launchpad }}
                </td>
                <td
                  class="py-4 px-4 bg-amber-500/[0.04] text-xs sm:text-sm"
                  :class="[row.highlightGrowth || (row.highlightCustom ? 'text-emerald-400 font-medium' : 'text-alabaster'), row.monoRow ? 'font-mono text-xs text-zinc-400' : '']"
                >
                  {{ row.growth }}
                </td>
                <td
                  class="py-4 px-4 text-xs sm:text-sm"
                  :class="[row.highlightSovereign || (row.highlightCustom ? 'text-emerald-400 font-medium' : 'text-zinc-300'), row.monoRow ? 'font-mono text-xs text-zinc-400' : '']"
                >
                  {{ row.sovereign }}
                </td>
                <td
                  class="py-4 px-4 text-xs sm:text-sm"
                  :class="row.monoRow ? 'font-mono text-xs text-zinc-400' : 'text-zinc-300'"
                >
                  {{ row.revamp }}
                </td>
              </tr>
              <tr class="bg-white/[0.015]">
                <td class="py-5 px-6 font-mono text-xs text-zinc-400">REQUEST QUOTE</td>
                <td class="py-5 px-4">
                  <button
                    type="button"
                    class="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/15 text-xs font-semibold text-alabaster cursor-pointer"
                    @click="emit('choosePlan', 'LaunchPad', 'Template-Style Managed Website')"
                  >
                    Quote LaunchPad
                  </button>
                </td>
                <td class="py-5 px-4 bg-amber-500/[0.04]">
                  <button
                    type="button"
                    class="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-xs font-semibold text-zinc-950 cursor-pointer"
                    @click="emit('choosePlan', 'Growth Engine', 'Custom Brand, UI/UX, Deep SEO & Full Care')"
                  >
                    Quote Growth Engine
                  </button>
                </td>
                <td class="py-5 px-4">
                  <button
                    type="button"
                    class="w-full py-2.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/40 text-xs font-semibold text-sky-200 cursor-pointer"
                    @click="emit('choosePlan', 'Sovereign Build', 'Custom Build & Full Code Handover')"
                  >
                    Quote Sovereign
                  </button>
                </td>
                <td class="py-5 px-4">
                  <button
                    type="button"
                    class="w-full py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/45 text-xs font-semibold text-emerald-200 cursor-pointer"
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

      <!-- Part B: How I Work vs. Agencies & Templates -->
      <div>
        <h2 class="font-display text-2xl sm:text-3xl font-bold text-alabaster mb-8">How I Work vs. Agencies &amp; Templates</h2>

        <!-- Mobile Cards -->
        <div class="md:hidden space-y-4">
          <div v-for="row in vsRows" :key="row.criteria" class="obsidian-card rounded-2xl p-4 space-y-2.5">
            <div class="text-sm font-semibold text-alabaster border-b border-white/[0.06] pb-2">{{ row.criteria }}</div>
            <div class="space-y-1.5 text-xs">
              <div class="p-2.5 rounded-lg bg-amber-500/[0.06] border border-amber-500/20">
                <span class="font-mono text-[10px] uppercase text-amber-400 block mb-0.5">Abhilash S (Direct)</span>
                <span class="text-zinc-100">{{ row.me }}</span>
              </div>
              <div class="flex justify-between gap-3 px-1">
                <span class="font-mono text-[10px] uppercase text-zinc-500 shrink-0">Agencies</span>
                <span class="text-right text-zinc-400">{{ row.agency }}</span>
              </div>
              <div class="flex justify-between gap-3 px-1">
                <span class="font-mono text-[10px] uppercase text-zinc-500 shrink-0">Low-Cost Dev</span>
                <span class="text-right text-zinc-400">{{ row.freelancer }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Desktop Table -->
        <div class="hidden md:block obsidian-card rounded-3xl overflow-hidden overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr class="border-b border-white/[0.08] bg-white/[0.02]">
                <th class="py-5 px-6 font-mono text-xs uppercase tracking-widest text-zinc-400">Criteria</th>
                <th class="py-5 px-6 font-display text-sm font-bold text-amber-400 bg-amber-500/[0.06]">Abhilash S (Direct)</th>
                <th class="py-5 px-6 font-display text-sm font-semibold text-zinc-400">Traditional Agencies</th>
                <th class="py-5 px-6 font-display text-sm font-semibold text-zinc-400">Low-Cost Freelancers</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/[0.06] text-sm">
              <tr v-for="row in vsRows" :key="row.criteria">
                <td class="py-4 px-6 font-medium text-alabaster">{{ row.criteria }}</td>
                <td class="py-4 px-6 bg-amber-500/[0.04]" :class="row.highlightMe ? 'text-amber-400 font-medium' : 'text-zinc-200'">
                  {{ row.me }}
                </td>
                <td class="py-4 px-6" :class="row.agencyDim ? 'text-zinc-500' : 'text-zinc-400'">{{ row.agency }}</td>
                <td class="py-4 px-6" :class="row.freelancerDim ? 'text-zinc-500' : 'text-zinc-400'">{{ row.freelancer }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
</template>
