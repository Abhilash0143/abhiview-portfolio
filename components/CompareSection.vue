<script setup lang="ts">
import type { PageId } from './SiteHeader.vue'

const emit = defineEmits<{
  (e: 'navigate', pageId: PageId): void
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

type CellMark = 'yes' | 'no' | 'opt'
type PlanColKey = 'launchpad' | 'growth' | 'sovereign' | 'revamp'

interface MobileMarkRow {
  feature: string
  launchpad: CellMark
  growth: CellMark
  sovereign: CellMark
  revamp: CellMark
}

const mobileColumns: {
  key: PlanColKey
  yesClass: string
  optClass: string
  colClass?: string
}[] = [
  {
    key: 'launchpad',
    yesClass: 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300',
    optClass: 'bg-zinc-800/90 border-white/10 text-zinc-300',
  },
  {
    key: 'growth',
    yesClass: 'bg-amber-500/20 border-amber-400/50 text-amber-300',
    optClass: 'bg-amber-500/10 border-amber-500/25 text-amber-300',
    colClass: 'bg-amber-500/[0.05] border-x border-amber-500/15 h-full',
  },
  {
    key: 'sovereign',
    yesClass: 'bg-sky-500/15 border-sky-400/40 text-sky-300',
    optClass: 'bg-sky-500/10 border-sky-400/25 text-sky-300',
  },
  {
    key: 'revamp',
    yesClass: 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300',
    optClass: 'bg-emerald-500/10 border-emerald-400/25 text-emerald-300',
  },
]

const mobileMarkRows: MobileMarkRow[] = [
  { feature: 'Template-Style Build', launchpad: 'yes', growth: 'no', sovereign: 'no', revamp: 'no' },
  { feature: 'Custom UI/UX & Logo', launchpad: 'no', growth: 'yes', sovereign: 'yes', revamp: 'opt' },
  { feature: 'Managed Hosting & DNS', launchpad: 'yes', growth: 'yes', sovereign: 'no', revamp: 'no' },
  { feature: 'Launch & Schema SEO', launchpad: 'yes', growth: 'yes', sovereign: 'yes', revamp: 'opt' },
  { feature: 'Monthly SEO Reports', launchpad: 'no', growth: 'yes', sovereign: 'no', revamp: 'no' },
  { feature: 'Routine Care & Updates', launchpad: 'yes', growth: 'yes', sovereign: 'opt', revamp: 'yes' },
  { feature: '100% Code Ownership', launchpad: 'no', growth: 'no', sovereign: 'yes', revamp: 'yes' },
  { feature: 'Existing Site Revamp', launchpad: 'no', growth: 'no', sovereign: 'no', revamp: 'yes' },
  { feature: 'Direct Designer + Dev', launchpad: 'yes', growth: 'yes', sovereign: 'yes', revamp: 'yes' },
  { feature: 'Commerce / ERP Apps', launchpad: 'opt', growth: 'opt', sovereign: 'opt', revamp: 'opt' },
]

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
    <section class="pt-6 sm:pt-14 pb-16 sm:pb-20 space-y-7 sm:space-y-12">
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
            Side-by-side breakdown across <strong class="text-zinc-200">LaunchPad</strong>, <strong class="text-amber-300">Growth Engine</strong>, <strong class="text-sky-300">Sovereign Build</strong>, and <strong class="text-emerald-300">Revamp &amp; Updates</strong>.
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

      <!-- =============================================================== -->
      <!-- MOBILE COLUMN-WISE TICK / X MATRIX (Fits cleanly on 1 screen)   -->
      <!-- =============================================================== -->
      <div class="md:hidden space-y-4">
        <div class="rounded-2xl bg-[#0D0D13] border border-white/[0.09] shadow-2xl overflow-hidden">
          <!-- Column Headers -->
          <div class="grid grid-cols-12 items-end border-b border-white/[0.09] bg-white/[0.025] text-center">
            <div class="col-span-4 py-3 pl-3 pr-1.5 text-left font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              Feature
            </div>
            <div class="col-span-2 py-3 px-0.5 font-display text-[10px] leading-tight font-bold text-zinc-200">
              Launch<span class="block text-zinc-400 font-normal">Pad</span>
            </div>
            <div class="col-span-2 py-3 px-0.5 font-display text-[10px] leading-tight font-bold text-amber-400 bg-amber-500/[0.08] border-x border-amber-500/20">
              Growth<span class="block text-amber-300 text-[9px] font-mono">★ Top</span>
            </div>
            <div class="col-span-2 py-3 px-0.5 font-display text-[9.5px] leading-tight font-bold text-sky-400 tracking-tight">
              Sovereign<span class="block text-sky-300/75 font-normal text-[9px]">Own</span>
            </div>
            <div class="col-span-2 py-3 px-0.5 font-display text-[10px] leading-tight font-bold text-emerald-400">
              Revamp<span class="block text-emerald-300/75 font-normal text-[9px]">Sites</span>
            </div>
          </div>

          <!-- Feature Tick / Cross Rows -->
          <div class="divide-y divide-white/[0.06]">
            <div
              v-for="row in mobileMarkRows"
              :key="row.feature"
              class="grid grid-cols-12 items-center"
            >
              <div class="col-span-4 py-2.5 pl-3 pr-1.5 text-[11px] leading-snug font-medium text-zinc-200">
                {{ row.feature }}
              </div>

              <!-- 4 Side-by-Side Plan Cells (✓ / Opt / ✕) -->
              <div
                v-for="col in mobileColumns"
                :key="col.key"
                :class="['col-span-2 py-2.5 flex items-center justify-center', col.colClass]"
              >
                <span
                  v-if="row[col.key] === 'yes'"
                  aria-label="Included"
                  :class="['w-5 h-5 rounded-full border flex items-center justify-center text-[11px] font-bold', col.yesClass]"
                >
                  &#10003;
                </span>
                <span
                  v-else-if="row[col.key] === 'opt'"
                  :class="['px-1.5 py-0.5 rounded border font-mono text-[9px]', col.optClass]"
                >
                  Opt
                </span>
                <span v-else aria-label="Not included" class="text-zinc-600 text-xs font-semibold">&#10005;</span>
              </div>
            </div>
          </div>

          <!-- Legend Footer -->
          <div class="px-3 py-2.5 bg-white/[0.02] border-t border-white/[0.07] flex items-center justify-center gap-4 font-mono text-[10px] text-zinc-400">
            <span class="inline-flex items-center gap-1"><span class="text-emerald-300 font-bold">&#10003;</span> Included</span>
            <span class="inline-flex items-center gap-1"><span class="text-zinc-500 font-bold">&#10005;</span> Not included</span>
            <span class="inline-flex items-center gap-1"><span class="text-sky-300">Opt</span> Add-on / Scope</span>
          </div>
        </div>
      </div>

      <!-- =============================================================== -->
      <!-- DESKTOP COLUMN-WISE DETAILED COMPARISON TABLE (md+)             -->
      <!-- =============================================================== -->
      <div class="hidden md:block rounded-3xl bg-[#0D0D13] border border-white/[0.09] shadow-2xl overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full min-w-[760px] text-left border-collapse">
            <thead>
              <tr class="border-b border-white/[0.09] bg-white/[0.02]">
                <th class="w-[220px] py-5 px-6 border-r border-white/[0.08] font-mono text-xs uppercase tracking-widest text-zinc-400 align-bottom">
                  Deliverable
                </th>
                <th class="py-5 px-4 font-display text-sm font-bold text-alabaster align-bottom">
                  LaunchPad
                  <span class="block font-mono text-[11px] font-normal text-zinc-400 mt-0.5">Template-Style</span>
                </th>
                <th class="py-5 px-4 font-display text-sm font-bold text-amber-400 bg-amber-500/[0.07] border-x border-amber-500/20 align-bottom">
                  <span class="inline-block font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500 text-zinc-950 font-bold mb-1.5">
                    Most Requested
                  </span>
                  <span class="block">Growth Engine</span>
                  <span class="block font-mono text-[11px] font-normal text-zinc-300 mt-0.5">Custom + Full Care</span>
                </th>
                <th class="py-5 px-4 font-display text-sm font-bold text-sky-400 align-bottom">
                  Sovereign Build
                  <span class="block font-mono text-[11px] font-normal text-zinc-400 mt-0.5">100% Ownership</span>
                </th>
                <th class="py-5 px-4 font-display text-sm font-bold text-emerald-400 align-bottom">
                  Revamp &amp; Updates
                  <span class="block font-mono text-[11px] font-normal text-zinc-400 mt-0.5">Existing Websites</span>
                </th>
              </tr>
            </thead>

            <tbody class="divide-y divide-white/[0.06] text-sm">
              <tr v-for="row in planRows" :key="row.feature" class="hover:bg-white/[0.015] transition-colors">
                <td class="py-4 px-6 border-r border-white/[0.08] font-medium text-alabaster leading-snug">
                  {{ row.feature }}
                </td>
                <td
                  class="py-4 px-4 leading-relaxed"
                  :class="row.monoRow ? 'font-mono text-xs text-zinc-400' : 'text-zinc-300'"
                >
                  {{ row.launchpad }}
                </td>
                <td
                  class="py-4 px-4 bg-amber-500/[0.04] border-x border-amber-500/15 leading-relaxed"
                  :class="[
                    row.accentGrowth ? 'text-amber-300 font-medium' : 'text-alabaster',
                    row.monoRow ? 'font-mono text-xs text-zinc-300' : '',
                  ]"
                >
                  {{ row.growth }}
                </td>
                <td
                  class="py-4 px-4 leading-relaxed"
                  :class="[
                    row.accentSovereign ? 'text-sky-300 font-medium' : 'text-zinc-300',
                    row.monoRow ? 'font-mono text-xs text-zinc-400' : '',
                  ]"
                >
                  {{ row.sovereign }}
                </td>
                <td
                  class="py-4 px-4 leading-relaxed"
                  :class="row.monoRow ? 'font-mono text-xs text-zinc-400' : 'text-zinc-300'"
                >
                  {{ row.revamp }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Compact Differentiators Strip -->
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
