<script setup lang="ts">
import { ref } from 'vue'
import type { PageId } from './SiteHeader.vue'
import { usePlanDeckSpread } from '~/composables/usePlanDeckSpread'

const emit = defineEmits<{
  (e: 'navigate', pageId: PageId): void
  (e: 'choosePlan', planName: string, scopeLabel?: string): void
}>()

const addCareLite = ref(false)
const pagePlansGridRef = ref<HTMLElement | null>(null)
const { leftCardStyle, centerCardStyle, rightCardStyle, wingsHidden } = usePlanDeckSpread(pagePlansGridRef)
</script>

<template>
  <div id="page-plans" class="page-view">
    <section class="pt-14 pb-20">
      <!-- Header + Single Starting-At Price Anchor -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div class="max-w-2xl">
          <span class="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block mb-2.5">
            Plans
          </span>
          <h1 class="font-display text-3xl sm:text-5xl font-bold tracking-tight text-alabaster mb-3">
            Clear plans, quoted to your scope.
          </h1>
          <p class="text-base text-zinc-400">
            Pick the engagement model that fits whether you need a streamlined template launch, custom brand and UI/UX, full code ownership, or updates to an existing site.
          </p>
        </div>

        <div class="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 shrink-0">
          <div class="px-5 py-3 rounded-2xl bg-amber-500/10 border border-amber-500/40">
            <span class="font-mono text-[10px] uppercase tracking-widest text-amber-300 block mb-0.5">
              Flexible Scopes
            </span>
            <span class="font-display text-xl sm:text-2xl font-bold text-alabaster">
              Starting at just <span class="text-amber-400">&#8377;10,000</span>
            </span>
          </div>
          <button
            type="button"
            class="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 font-mono text-xs text-zinc-300 hover:text-amber-400 transition-colors cursor-pointer"
            @click="emit('navigate', 'compare')"
          >
            Compare All Plans &rarr;
          </button>
        </div>
      </div>

      <!-- 3 Core Website Launch Plans -->
      <div ref="pagePlansGridRef" class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-8 relative">
        <!-- LaunchPad: Structured Template-Style Build -->
        <div
          :style="leftCardStyle"
          :class="[
            'lg:col-span-4 rounded-3xl bg-[#101015] border border-white/10 p-7 sm:p-8 flex flex-col justify-between transition-colors hover:border-white/25 relative z-10 will-change-transform',
            { 'pointer-events-none': wingsHidden },
          ]"
        >
          <div>
            <div class="mb-5">
              <span class="font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-md bg-zinc-800/90 text-zinc-300 border border-white/10">
                Template-Style Build
              </span>
            </div>

            <h2 class="font-display text-3xl font-bold text-alabaster mb-2">LaunchPad</h2>
            <p class="text-sm text-zinc-400 leading-relaxed mb-5">
              Ideal for clinics, creators, and local businesses wanting a clean, structured template-style website launched quickly with ongoing care.
            </p>

            <div class="inline-flex items-center px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-zinc-300 mb-6">
              Uses your existing brand assets
            </div>

            <div class="grid grid-cols-2 gap-3 pt-5 border-t border-white/[0.07] mb-7">
              <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <span class="font-mono text-[10px] text-amber-400 block mb-0.5">LAYOUT</span>
                <span class="text-xs font-medium text-alabaster">Template-Style Build</span>
              </div>
              <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <span class="font-mono text-[10px] text-amber-400 block mb-0.5">CARE</span>
                <span class="text-xs font-medium text-alabaster">Routine Upkeep</span>
              </div>
              <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <span class="font-mono text-[10px] text-amber-400 block mb-0.5">INFRA</span>
                <span class="text-xs font-medium text-alabaster">Hosting &amp; SSL</span>
              </div>
              <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <span class="font-mono text-[10px] text-amber-400 block mb-0.5">SEARCH</span>
                <span class="text-xs font-medium text-alabaster">Foundational SEO</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            class="w-full py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/15 text-alabaster font-semibold text-sm transition-colors cursor-pointer"
            @click="emit('choosePlan', 'LaunchPad', 'Template-Style Managed Website')"
          >
            Quote LaunchPad &rarr;
          </button>
        </div>

        <!-- Growth Engine: Front Anchor Card -->
        <div
          :style="centerCardStyle"
          class="lg:col-span-4 rounded-3xl bg-gradient-to-b from-[#291C0B] via-[#15110B] to-[#0B0B0F] border border-amber-500/60 p-7 sm:p-8 flex flex-col justify-between relative z-20 shadow-[0_0_45px_rgba(245,158,11,0.16)] will-change-transform"
        >
          <div class="absolute -top-3.5 left-7 px-3.5 py-1 rounded-full bg-amber-500 text-zinc-950 font-mono text-[11px] font-bold tracking-wider uppercase">
            Most Requested
          </div>

          <div>
            <div class="mb-5 mt-1">
              <span class="font-mono text-[11px] uppercase tracking-widest text-amber-400 font-semibold">
                Custom Brand + Full Care
              </span>
            </div>

            <h2 class="font-display text-3xl font-bold text-alabaster mb-2">Growth Engine</h2>
            <p class="text-sm text-zinc-300 leading-relaxed mb-5">
              Custom logo design, original UI/UX layouts, strong search optimization, and monthly analytics for growing teams.
            </p>

            <div class="px-4 py-3 rounded-2xl bg-amber-500/12 border border-amber-500/30 mb-6">
              <span class="font-mono text-[11px] text-amber-300 font-semibold block">
                Full Design &amp; DNS Management
              </span>
              <span class="text-xs text-zinc-300 mt-0.5 block">
                Includes custom UI/UX, original logo work, monthly traffic reports, and Cloudflare DNS care.
              </span>
            </div>

            <ul class="space-y-3 text-sm text-zinc-200 border-t border-amber-500/20 pt-5 mb-7">
              <li class="flex items-start gap-2.5">
                <span class="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0"></span>
                <span><strong class="text-alabaster">Custom UI/UX &amp; Logo:</strong> Brand marks, Figma layouts, and full build</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0"></span>
                <span><strong class="text-alabaster">Priority Maintenance:</strong> New sections, updates, and speed tuning</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0"></span>
                <span><strong class="text-alabaster">Deep SEO &amp; Reporting:</strong> Schema markup and monthly search metrics</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            class="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm transition-colors cursor-pointer"
            @click="emit('choosePlan', 'Growth Engine', 'Custom Brand, UI/UX, Deep SEO & Full Care')"
          >
            Quote Growth Engine &rarr;
          </button>
        </div>

        <!-- Sovereign Build: 100% Ownership & Full Handover -->
        <div
          :style="rightCardStyle"
          :class="[
            'lg:col-span-4 rounded-3xl bg-gradient-to-br from-[#0F1D2C] via-[#0C1017] to-[#0A0A0D] border border-sky-400/35 p-7 sm:p-8 flex flex-col justify-between transition-colors hover:border-sky-400/55 relative z-10 will-change-transform',
            { 'pointer-events-none': wingsHidden },
          ]"
        >
          <div>
            <div class="mb-5">
              <span class="font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-md bg-sky-500/10 text-sky-300 border border-sky-400/25">
                100% Client Ownership
              </span>
            </div>

            <h2 class="font-display text-3xl font-bold text-alabaster mb-2">Sovereign Build</h2>
            <p class="text-sm text-zinc-400 leading-relaxed mb-5">
              Custom UI/UX, brand design, and production code built with zero vendor lock-in. Every file and repo is transferred to you.
            </p>

            <div class="p-3.5 rounded-2xl bg-sky-500/[0.08] border border-sky-400/25 mb-5">
              <div class="font-mono text-[11px] text-sky-300 font-semibold">Full Code &amp; Asset Handover</div>
              <div class="text-xs text-zinc-400 mt-0.5">Git repository, Figma files, and hosting credentials delivered cleanly.</div>
            </div>

            <button
              type="button"
              class="mb-5 w-full text-left px-4 py-2.5 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-2"
              :class="
                addCareLite
                  ? 'bg-sky-500/15 border-sky-400/50 text-sky-200'
                  : 'bg-white/[0.02] border-white/10 text-zinc-400 hover:text-sky-300'
              "
              @click="addCareLite = !addCareLite"
            >
              <span class="font-mono text-xs">
                {{ addCareLite ? '✓ Care Lite add-on selected' : '+ Add Care Lite (Maintenance-Only)' }}
              </span>
              <span class="font-mono text-[10px] uppercase opacity-75">Optional</span>
            </button>

            <ul class="space-y-2.5 text-sm text-zinc-300 border-t border-white/[0.07] pt-5 mb-7">
              <li class="flex items-start gap-2.5">
                <span class="text-sky-400 mt-0.5">&#10003;</span>
                <span>Custom UI/UX, logo, and full-stack build</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="text-sky-400 mt-0.5">&#10003;</span>
                <span>Deployed directly on your domain and host</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="text-sky-400 mt-0.5">&#10003;</span>
                <span>Optional Care Lite upkeep anytime post-launch</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            class="w-full py-3.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/40 text-sky-200 font-semibold text-sm transition-colors cursor-pointer"
            @click="
              emit(
                'choosePlan',
                addCareLite ? 'Sovereign Build + Care Lite' : 'Sovereign Build',
                addCareLite ? 'Custom Build, Handover + Care Lite' : 'Custom Build & Full Code Handover',
              )
            "
          >
            {{ addCareLite ? 'Quote Sovereign + Care Lite →' : 'Quote Sovereign Build →' }}
          </button>
        </div>
      </div>

      <!-- Secondary Pair: Existing Site Revamp + Commerce & Web Apps -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Revamp & Updates (Existing Sites) -->
        <div class="rounded-3xl bg-gradient-to-br from-emerald-500/[0.09] via-[#0B1210] to-[#0A0D0C] border border-emerald-500/35 p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <div class="mb-4">
              <span class="font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                For Existing Websites
              </span>
            </div>

            <h3 class="font-display text-2xl sm:text-3xl font-bold text-alabaster mb-2">Revamp &amp; Updates</h3>
            <p class="text-sm text-zinc-400 leading-relaxed mb-5">
              Already have a live site that feels dated or needs routine changes? Redesign stale pages, update content or product banners, fix mobile layout bugs, and keep everything running smoothly.
            </p>

            <div class="flex flex-wrap gap-2 mb-7">
              <span class="font-mono text-[11px] px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-200 border border-emerald-500/25">
                UI Redesign &amp; Polish
              </span>
              <span class="font-mono text-[11px] px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-200 border border-emerald-500/25">
                Content &amp; Banner Updates
              </span>
              <span class="font-mono text-[11px] px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-200 border border-emerald-500/25">
                Speed &amp; Mobile Fixes
              </span>
              <span class="font-mono text-[11px] px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-200 border border-emerald-500/25">
                Ongoing Upkeep
              </span>
            </div>
          </div>

          <button
            type="button"
            class="w-full sm:w-auto self-start px-6 py-3.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/45 text-emerald-200 font-semibold text-sm transition-colors cursor-pointer"
            @click="emit('choosePlan', 'Revamp & Updates', 'Existing Site Redesign & Content Updates')"
          >
            Quote Revamp &amp; Updates &rarr;
          </button>
        </div>

        <!-- Commerce & Custom Apps -->
        <div class="rounded-3xl bg-charcoal border border-white/[0.08] p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <div class="mb-4">
              <span class="font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/25">
                Custom Scope
              </span>
            </div>

            <h3 class="font-display text-2xl sm:text-3xl font-bold text-alabaster mb-2">Commerce &amp; Web Apps</h3>
            <p class="text-sm text-zinc-400 leading-relaxed mb-5">
              Building an online storefront, payment checkout, multi-role ERP system, or operations dashboard? Scoped and quoted clearly around your exact product requirements.
            </p>

            <div class="flex flex-wrap gap-2 mb-7">
              <span class="font-mono text-[11px] px-3 py-1 rounded-full bg-white/[0.04] text-zinc-300 border border-white/[0.07]">
                E-Commerce &amp; Cart
              </span>
              <span class="font-mono text-[11px] px-3 py-1 rounded-full bg-white/[0.04] text-zinc-300 border border-white/[0.07]">
                Razorpay / Stripe
              </span>
              <span class="font-mono text-[11px] px-3 py-1 rounded-full bg-white/[0.04] text-zinc-300 border border-white/[0.07]">
                ERP &amp; Operations
              </span>
              <span class="font-mono text-[11px] px-3 py-1 rounded-full bg-white/[0.04] text-zinc-300 border border-white/[0.07]">
                Admin Dashboards
              </span>
            </div>
          </div>

          <button
            type="button"
            class="w-full sm:w-auto self-start px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm transition-colors cursor-pointer"
            @click="emit('choosePlan', 'Bespoke Commerce & Apps', 'Custom Storefront, ERP or Web App')"
          >
            Scope Custom Build &rarr;
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
