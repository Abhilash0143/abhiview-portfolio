<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  (e: 'cta'): void
}>()

const activeCompareMode = ref<'website' | 'social'>('website')
const activePillarIdx = ref<number>(0)

const pillars = [
  {
    code: '01',
    tag: 'Credibility',
    title: '24/7 Trust & First Impression',
    summary:
      'Customers check Google before buying. A custom, mobile-fast site proves your business is established and reliable around the clock.',
  },
  {
    code: '02',
    tag: 'Conversion',
    title: 'Direct Lead & Revenue Engine',
    summary:
      'Algorithms change overnight; your website stays yours. Capture inquiries, bookings, WhatsApp chats, or direct payments cleanly.',
  },
  {
    code: '03',
    tag: 'Visibility',
    title: 'Found on Google & Maps Search',
    summary:
      'Technical SEO and clean schema structure put your brand in front of buyers who are actively searching for what you sell.',
  },
  {
    code: '04',
    tag: 'Scalability',
    title: 'An Asset That Grows With You',
    summary:
      'Launch clean today and expand smoothly into product catalogs, pricing calculators, client portals, or custom operations apps.',
  },
] as const

const comparisonPoints = {
  website: [
    'Ranks on Google for high-intent customer searches',
    'Clear services, pricing clarity & instant quote capture',
    '100% owned brand asset with zero platform lock-in',
  ],
  social: [
    'Buried quickly inside fast-moving algorithm feeds',
    'Visitors struggle to find structured services or trust signals',
    'Slow manual DM back-and-forth for every basic question',
  ],
} as const
</script>

<template>
  <section id="why-website" class="py-12 sm:py-16 border-b border-white/[0.06]">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      <!-- Left Editorial Pitch + Owned vs Rented Comparison Switch -->
      <div class="lg:col-span-5 space-y-5">
        <div class="space-y-2.5">
          <span class="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block">
            04 / Business Impact
          </span>
          <h2 class="font-display text-2xl sm:text-4xl font-bold tracking-tight text-alabaster leading-[1.12]">
            Why a commercial website matters for your business.
          </h2>
          <p class="text-sm text-zinc-400 leading-relaxed">
            Social profiles rent attention. A dedicated commercial website gives your brand lasting authority, search discovery, and automated conversions.
          </p>
        </div>

        <!-- Calm Interactive Reality Check -->
        <div class="rounded-2xl bg-[#0E0E14] border border-white/[0.08] p-4 space-y-3.5">
          <div class="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-zinc-950/90 border border-white/[0.06]">
            <button
              type="button"
              class="py-2 px-3 rounded-lg font-mono text-[11px] transition-colors cursor-pointer"
              :class="
                activeCompareMode === 'website'
                  ? 'bg-amber-500 text-zinc-950 font-bold'
                  : 'text-zinc-400 hover:text-zinc-200'
              "
              @click="activeCompareMode = 'website'"
            >
              Commercial Website
            </button>
            <button
              type="button"
              class="py-2 px-3 rounded-lg font-mono text-[11px] transition-colors cursor-pointer"
              :class="
                activeCompareMode === 'social'
                  ? 'bg-zinc-800 text-zinc-100 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              "
              @click="activeCompareMode = 'social'"
            >
              Social Media Only
            </button>
          </div>

          <ul class="space-y-2 text-xs leading-relaxed">
            <li
              v-for="point in comparisonPoints[activeCompareMode]"
              :key="point"
              class="flex items-start gap-2.5"
              :class="activeCompareMode === 'website' ? 'text-zinc-200' : 'text-zinc-400'"
            >
              <span
                class="mt-0.5 shrink-0 font-mono"
                :class="activeCompareMode === 'website' ? 'text-emerald-400' : 'text-zinc-500'"
              >
                {{ activeCompareMode === 'website' ? '✓' : '—' }}
              </span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>

        <div>
          <button
            type="button"
            class="inline-flex items-center gap-2 font-mono text-xs text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
            @click="emit('cta')"
          >
            <span>Discuss your business website</span>
            <span>&rarr;</span>
          </button>
        </div>
      </div>

      <!-- Right 4 Clean Open Hairline Pillars (Zero Card Clutter) -->
      <div class="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
        <button
          v-for="(pillar, idx) in pillars"
          :key="pillar.code"
          type="button"
          class="w-full text-left py-4 sm:py-5 px-2 sm:px-4 flex items-start gap-3.5 sm:gap-5 transition-colors cursor-pointer"
          :class="activePillarIdx === idx ? 'bg-white/[0.02]' : 'hover:bg-white/[0.015]'"
          @mouseenter="activePillarIdx = idx"
          @click="activePillarIdx = idx"
        >
          <span
            class="font-mono text-xs pt-1 shrink-0 transition-colors"
            :class="activePillarIdx === idx ? 'text-amber-400 font-bold' : 'text-zinc-500'"
          >
            {{ pillar.code }}
          </span>

          <div class="space-y-1 flex-1 min-w-0">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3
                class="font-display text-base sm:text-lg font-semibold transition-colors"
                :class="activePillarIdx === idx ? 'text-alabaster' : 'text-zinc-200'"
              >
                {{ pillar.title }}
              </h3>
              <span
                class="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border transition-colors"
                :class="
                  activePillarIdx === idx
                    ? 'text-amber-300 bg-amber-500/10 border-amber-500/25'
                    : 'text-zinc-500 bg-white/[0.03] border-white/[0.06]'
                "
              >
                {{ pillar.tag }}
              </span>
            </div>
            <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-2xl">
              {{ pillar.summary }}
            </p>
          </div>
        </button>
      </div>
    </div>
  </section>
</template>
