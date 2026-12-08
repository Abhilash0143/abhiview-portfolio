<script setup lang="ts">
import { computed, ref } from 'vue'

export type MobilePlanId = 'growth' | 'launchpad' | 'sovereign' | 'revamp' | 'apps'

const emit = defineEmits<{
  (e: 'choosePlan', planName: string, scopeLabel?: string): void
}>()

const activeTab = ref<MobilePlanId>('growth')
const addCareLite = ref(false)

interface MobilePlanDef {
  id: MobilePlanId
  tabLabel: string
  spanClass: string
  badge: string
  subTag: string
  title: string
  pitch: string
  points: string[]
  cardClass: string
  badgeClass: string
  btnClass: string
  btnText: string
  quoteName: string
  quoteScope: string
  activeTabClass: string
  idleTabClass: string
}

const plans: MobilePlanDef[] = [
  {
    id: 'growth',
    tabLabel: 'Growth ★',
    spanClass: 'col-span-2',
    badge: 'Most Requested',
    subTag: 'Custom + Full Care',
    title: 'Growth Engine',
    pitch: 'Custom UI/UX, original logo, deep SEO & priority monthly updates.',
    points: ['Custom logo & Figma UI/UX', 'Priority updates & speed care', 'Schema SEO & monthly reports'],
    cardClass: 'bg-gradient-to-b from-[#291C0B] via-[#15110B] to-[#0B0B0F] border-amber-500/60 shadow-[0_0_32px_rgba(245,158,11,0.14)]',
    badgeClass: 'bg-amber-500 text-zinc-950 font-bold rounded-full',
    btnClass: 'bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold',
    btnText: 'Quote Growth Engine →',
    quoteName: 'Growth Engine',
    quoteScope: 'Custom Brand, UI/UX, Deep SEO & Full Care',
    activeTabClass: 'bg-amber-500 text-zinc-950 font-bold shadow-[0_6px_14px_-4px_rgba(245,158,11,0.45)]',
    idleTabClass: 'text-amber-300/85 hover:text-amber-200',
  },
  {
    id: 'launchpad',
    tabLabel: 'LaunchPad',
    spanClass: 'col-span-2',
    badge: 'Template-Style',
    subTag: 'Fast Managed Launch',
    title: 'LaunchPad',
    pitch: 'Clean structured website launched fast with hosting & upkeep included.',
    points: ['Structured template-style build', 'Routine care & SSL hosting', 'Foundational on-page SEO'],
    cardClass: 'bg-[#101015] border-white/15',
    badgeClass: 'bg-zinc-800 text-zinc-200 border border-white/10 rounded-md',
    btnClass: 'bg-zinc-900 hover:bg-zinc-800 border border-white/15 text-alabaster font-semibold',
    btnText: 'Quote LaunchPad →',
    quoteName: 'LaunchPad',
    quoteScope: 'Template-Style Managed Website',
    activeTabClass: 'bg-zinc-800 text-alabaster font-semibold border border-white/15',
    idleTabClass: 'text-zinc-400 hover:text-zinc-200',
  },
  {
    id: 'sovereign',
    tabLabel: 'Sovereign',
    spanClass: 'col-span-2',
    badge: '100% Ownership',
    subTag: 'Zero Lock-In',
    title: 'Sovereign Build',
    pitch: 'Custom brand, UI/UX & full Git/Figma repo transferred directly to you.',
    points: ['Custom UI/UX, logo & codebase', 'Deployed on your domain & host', 'Zero vendor lock-in handover'],
    cardClass: 'bg-gradient-to-br from-[#0F1D2C] via-[#0C1017] to-[#0A0A0D] border-sky-400/40',
    badgeClass: 'bg-sky-500/15 text-sky-300 border border-sky-400/25 rounded-md',
    btnClass: 'bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/45 text-sky-200 font-semibold',
    btnText: 'Quote Sovereign Build →',
    quoteName: 'Sovereign Build',
    quoteScope: 'Custom Build & Full Code Handover',
    activeTabClass: 'bg-sky-500/20 text-sky-200 font-semibold border border-sky-400/45',
    idleTabClass: 'text-sky-300/75 hover:text-sky-200',
  },
  {
    id: 'revamp',
    tabLabel: 'Revamp & Edits',
    spanClass: 'col-span-3',
    badge: 'Existing Sites',
    subTag: 'Modernize & Maintain',
    title: 'Revamp & Updates',
    pitch: 'Refresh dated layouts, swap banners/copy, and fix mobile bugs.',
    points: ['UI polish & mobile fixes', 'Content & banner updates', 'Speed & SEO cleanup'],
    cardClass: 'bg-gradient-to-br from-emerald-500/[0.09] via-[#0B1210] to-[#0A0D0C] border-emerald-500/35',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 rounded-md',
    btnClass: 'bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/45 text-emerald-200 font-semibold',
    btnText: 'Quote Revamp & Updates →',
    quoteName: 'Revamp & Updates',
    quoteScope: 'Existing Site Redesign & Content Updates',
    activeTabClass: 'bg-emerald-500/20 text-emerald-200 font-semibold border border-emerald-400/45',
    idleTabClass: 'text-emerald-300/75 hover:text-emerald-200',
  },
  {
    id: 'apps',
    tabLabel: 'Commerce & Apps',
    spanClass: 'col-span-3',
    badge: 'Custom Scope',
    subTag: 'Full-Stack Software',
    title: 'Commerce & Web Apps',
    pitch: 'E-commerce stores, Razorpay/Stripe checkouts, ERPs & dashboards.',
    points: ['Storefronts & payment flows', 'Multi-role ERP & permissions', 'Postgres & custom REST APIs'],
    cardClass: 'bg-[#121218] border-white/12',
    badgeClass: 'bg-amber-500/10 text-amber-300 border border-amber-500/25 rounded-md',
    btnClass: 'bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold',
    btnText: 'Scope Custom Build →',
    quoteName: 'Bespoke Commerce & Apps',
    quoteScope: 'Custom Storefront, ERP or Web App',
    activeTabClass: 'bg-white/10 text-alabaster font-semibold border border-white/20',
    idleTabClass: 'text-zinc-400 hover:text-zinc-200',
  },
]

const currentPlan = computed(() => plans.find((p) => p.id === activeTab.value) || plans[0])

function requestQuote() {
  const plan = currentPlan.value
  if (plan.id === 'sovereign' && addCareLite.value) {
    emit('choosePlan', 'Sovereign Build + Care Lite', 'Custom Build, Handover + Care Lite')
    return
  }
  emit('choosePlan', plan.quoteName, plan.quoteScope)
}
</script>

<template>
  <div class="lg:hidden space-y-3.5">
    <!-- Unified 5-Plan Segmented Selector (No Vertical Scrolling Stack) -->
    <div class="grid grid-cols-6 gap-1.5 p-1.5 rounded-2xl bg-[#101016] border border-white/[0.08]">
      <button
        v-for="p in plans"
        :key="p.id"
        type="button"
        :class="[
          p.spanClass,
          'py-2 px-2 rounded-xl font-mono text-[11px] transition-all cursor-pointer text-center truncate',
          activeTab === p.id ? p.activeTabClass : p.idleTabClass,
        ]"
        @click="activeTab = p.id"
      >
        {{ p.tabLabel }}
      </button>
    </div>

    <!-- Single Crisp Plan Spotlight Card -->
    <div :class="['rounded-3xl border p-5 space-y-4 transition-all', currentPlan.cardClass]">
      <div class="space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <span :class="['font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5', currentPlan.badgeClass]">
            {{ currentPlan.badge }}
          </span>
          <span class="font-mono text-[10px] text-zinc-400">{{ currentPlan.subTag }}</span>
        </div>

        <h3 class="font-display text-2xl font-bold text-alabaster">{{ currentPlan.title }}</h3>
        <p class="text-xs text-zinc-300 leading-relaxed">{{ currentPlan.pitch }}</p>
      </div>

      <!-- Optional Care Lite toggle strictly when Sovereign is selected -->
      <button
        v-if="currentPlan.id === 'sovereign'"
        type="button"
        class="w-full text-left px-3.5 py-2 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-2"
        :class="
          addCareLite
            ? 'bg-sky-500/15 border-sky-400/50 text-sky-200'
            : 'bg-white/[0.02] border-white/10 text-zinc-400'
        "
        @click="addCareLite = !addCareLite"
      >
        <span class="font-mono text-[11px]">
          {{ addCareLite ? '✓ Care Lite upkeep included' : '+ Add Care Lite (Upkeep)' }}
        </span>
        <span class="font-mono text-[10px] uppercase opacity-75">Optional</span>
      </button>

      <ul class="space-y-2 text-xs text-zinc-200 border-t border-white/[0.08] pt-3">
        <li v-for="pt in currentPlan.points" :key="pt" class="flex items-center gap-2">
          <span class="text-amber-400 shrink-0">&#10003;</span>
          <span>{{ pt }}</span>
        </li>
      </ul>

      <button
        type="button"
        :class="['w-full py-3 rounded-xl text-sm transition-colors cursor-pointer', currentPlan.btnClass]"
        @click="requestQuote"
      >
        {{
          currentPlan.id === 'sovereign' && addCareLite
            ? 'Quote Sovereign + Care Lite →'
            : currentPlan.btnText
        }}
      </button>
    </div>
  </div>
</template>
