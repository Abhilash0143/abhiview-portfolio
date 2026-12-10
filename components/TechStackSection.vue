<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'

interface FocusedTech {
  id: string
  name: string
  discipline: string
  detail: string
  accentHex: string
  waveClass: string
}

const focusedStack: FocusedTech[] = [
  {
    id: 'figma',
    name: 'Figma',
    discipline: 'Design',
    detail: 'UI/UX Systems & Prototypes',
    accentHex: '#A259FF',
    waveClass: 'lg:-translate-y-4',
  },
  {
    id: 'photoshop',
    name: 'Photoshop',
    discipline: 'Graphics',
    detail: 'Product Visuals & Brand Assets',
    accentHex: '#31A8FF',
    waveClass: 'lg:translate-y-3',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    discipline: 'Language',
    detail: 'Interactive Browser & DOM Logic',
    accentHex: '#F7DF1E',
    waveClass: 'lg:-translate-y-5',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    discipline: 'Language',
    detail: 'Type-Safe Full-Stack Code',
    accentHex: '#3178C6',
    waveClass: 'lg:translate-y-2',
  },
  {
    id: 'react',
    name: 'React',
    discipline: 'Frontend',
    detail: 'Component-Driven Interfaces',
    accentHex: '#61DAFB',
    waveClass: 'lg:-translate-y-4',
  },
  {
    id: 'vue',
    name: 'Vue.js',
    discipline: 'Frontend',
    detail: 'Reactive Web Applications',
    accentHex: '#41B883',
    waveClass: 'lg:translate-y-4',
  },
  {
    id: 'nuxt',
    name: 'Nuxt 3',
    discipline: 'Framework',
    detail: 'SSR, SEO & Edge Sites',
    accentHex: '#00DC82',
    waveClass: 'lg:-translate-y-5',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    discipline: 'Styling',
    detail: 'Tokenized Responsive UI',
    accentHex: '#38BDF8',
    waveClass: 'lg:translate-y-3',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    discipline: 'Backend',
    detail: 'Express APIs & Services',
    accentHex: '#5FA04E',
    waveClass: 'lg:-translate-y-4',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    discipline: 'Database',
    detail: 'Relational Data & Audits',
    accentHex: '#4169E1',
    waveClass: 'lg:translate-y-4',
  },
  {
    id: 'docker',
    name: 'Docker',
    discipline: 'DevOps',
    detail: 'Reproducible Containers',
    accentHex: '#2496ED',
    waveClass: 'lg:-translate-y-4',
  },
  {
    id: 'aws',
    name: 'AWS',
    discipline: 'Cloud',
    detail: 'Production Cloud Hosting',
    accentHex: '#FF9900',
    waveClass: 'lg:translate-y-2',
  },
]

const activeIdx = ref(0)
const isPaused = ref(false)
let cycleTimer: ReturnType<typeof setInterval> | null = null

const activeTech = computed(() => focusedStack[activeIdx.value])

function selectTech(idx: number) {
  activeIdx.value = idx
  isPaused.value = true
}

function resumeCycle() {
  isPaused.value = false
}

function getDistanceScale(idx: number): string {
  const dist = Math.abs(idx - activeIdx.value)
  if (dist === 0) return 'scale-[1.22] -translate-y-2 z-20'
  if (dist === 1) return 'scale-105 -translate-y-0.5 z-10'
  return 'opacity-75 hover:opacity-100'
}

onMounted(() => {
  cycleTimer = setInterval(() => {
    if (!isPaused.value) {
      activeIdx.value = (activeIdx.value + 1) % focusedStack.length
    }
  }, 2600)
})

onUnmounted(() => {
  if (cycleTimer) clearInterval(cycleTimer)
})
</script>

<template>
  <section id="home-stack" class="py-10 sm:py-14 border-b border-white/[0.06] overflow-hidden">
    <!-- Minimal Centered Header -->
    <div class="text-center max-w-xl mx-auto space-y-1.5 mb-8 sm:mb-10">
      <span class="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block">
        01 / Core Toolkit
      </span>
      <h2 class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-alabaster">
        Focused stack. Built to ship.
      </h2>
    </div>

    <!-- Undulating Magnetic Constellation (Zero Boxes, Zero Filters) -->
    <div
      class="relative py-5 sm:py-8"
      @mouseleave="resumeCycle"
    >
      <!-- Subtle Horizontal Constellation Hairline Behind Nodes -->
      <div
        class="pointer-events-none hidden lg:block absolute left-8 right-8 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[480px] h-28 rounded-full blur-3xl opacity-30 transition-colors duration-500"
        :style="{ backgroundColor: activeTech.accentHex }"
        aria-hidden="true"
      ></div>

      <!-- Staggered Floating Logo Medallions -->
      <div class="relative flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-x-4 gap-y-4 sm:gap-x-5 sm:gap-y-5 lg:gap-2 px-2 sm:px-4">
        <button
          v-for="(item, idx) in focusedStack"
          :key="item.id"
          type="button"
          :aria-label="`${item.name} — ${item.detail}`"
          :class="[
            'group relative flex flex-col items-center cursor-pointer transition-all duration-300 ease-out focus:outline-none',
            item.waveClass,
            getDistanceScale(idx),
          ]"
          @mouseenter="selectTech(idx)"
          @focus="selectTech(idx)"
          @click="selectTech(idx)"
        >
          <!-- Circular Floating Glass Emblem -->
          <div
            class="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center border transition-all duration-300 backdrop-blur-md"
            :style="
              activeIdx === idx
                ? {
                    backgroundColor: 'rgba(18, 18, 26, 0.96)',
                    borderColor: `${item.accentHex}99`,
                    boxShadow: `0 12px 28px -8px ${item.accentHex}66, 0 0 0 1px ${item.accentHex}33`,
                  }
                : {
                    backgroundColor: 'rgba(13, 13, 19, 0.85)',
                    borderColor: 'rgba(255, 255, 255, 0.08)',
                  }
            "
          >
            <!-- Figma -->
            <svg v-if="item.id === 'figma'" viewBox="0 0 24 24" class="w-5 h-5 sm:w-6 sm:h-6">
              <path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 0 1 0-6.5z" fill="#F24E1E" />
              <path d="M12 2h3.5a3.25 3.25 0 0 1 0 6.5H12V2z" fill="#FF7262" />
              <path d="M8.5 8.5H12V15H8.5a3.25 3.25 0 0 1 0-6.5z" fill="#A259FF" />
              <circle cx="15.25" cy="11.75" r="3.25" fill="#1ABCFE" />
              <path d="M8.5 15H12v3.25A3.25 3.25 0 1 1 8.5 15z" fill="#0ACF83" />
            </svg>

            <!-- Photoshop -->
            <svg v-else-if="item.id === 'photoshop'" viewBox="0 0 24 24" class="w-6 h-6">
              <rect x="2" y="2" width="20" height="20" rx="5" fill="#001E36" stroke="#31A8FF" stroke-width="1.3" />
              <text
                x="12"
                y="15.6"
                text-anchor="middle"
                fill="#31A8FF"
                font-family="system-ui, sans-serif"
                font-weight="800"
                font-size="10.2"
              >
                Ps
              </text>
            </svg>

            <!-- JavaScript -->
            <svg v-else-if="item.id === 'javascript'" viewBox="0 0 24 24" class="w-6 h-6">
              <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#F7DF1E" />
              <text
                x="14.2"
                y="18.6"
                text-anchor="middle"
                fill="#111827"
                font-family="system-ui, sans-serif"
                font-weight="800"
                font-size="10.5"
              >
                JS
              </text>
            </svg>

            <!-- TypeScript -->
            <svg v-else-if="item.id === 'typescript'" viewBox="0 0 24 24" class="w-6 h-6">
              <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#3178C6" />
              <text
                x="14.2"
                y="18.6"
                text-anchor="middle"
                fill="#FFFFFF"
                font-family="system-ui, sans-serif"
                font-weight="800"
                font-size="10.5"
              >
                TS
              </text>
            </svg>

            <!-- React -->
            <svg v-else-if="item.id === 'react'" viewBox="0 0 24 24" class="w-6 h-6 sm:w-7 sm:h-7">
              <circle cx="12" cy="12" r="2" fill="#61DAFB" />
              <ellipse cx="12" cy="12" rx="9.5" ry="3.7" fill="none" stroke="#61DAFB" stroke-width="1.3" />
              <ellipse
                cx="12"
                cy="12"
                rx="9.5"
                ry="3.7"
                fill="none"
                stroke="#61DAFB"
                stroke-width="1.3"
                transform="rotate(60 12 12)"
              />
              <ellipse
                cx="12"
                cy="12"
                rx="9.5"
                ry="3.7"
                fill="none"
                stroke="#61DAFB"
                stroke-width="1.3"
                transform="rotate(-60 12 12)"
              />
            </svg>

            <!-- Vue.js -->
            <svg v-else-if="item.id === 'vue'" viewBox="0 0 24 24" class="w-5 h-5 sm:w-6 sm:h-6">
              <polygon points="2,4 9.2,4 12,8.8 14.8,4 22,4 12,21" fill="#41B883" />
              <polygon points="5.9,4 9.2,4 12,8.8 14.8,4 18.1,4 12,14.3" fill="#34495E" />
            </svg>

            <!-- Nuxt 3 -->
            <svg v-else-if="item.id === 'nuxt'" viewBox="0 0 24 24" class="w-6 h-6">
              <path
                d="M2.5 18.5h7.6l-3.8-6.6zM10.2 18.5h11.3l-5.65-9.8z"
                fill="none"
                stroke="#00DC82"
                stroke-width="1.7"
                stroke-linejoin="round"
              />
              <polygon points="5.8,18.5 14.2,18.5 10,11.2" fill="#00DC82" />
            </svg>

            <!-- Tailwind CSS -->
            <svg v-else-if="item.id === 'tailwind'" viewBox="0 0 24 24" class="w-6 h-6 sm:w-7 sm:h-7">
              <path
                d="M7 9.5C7.9 6 10.1 4.5 13 4.5c3.2 0 3.9 2.3 5.3 2.7 1.1.3 2-.1 2.9-1.2-.9 3.5-3.1 5-6 5-3.2 0-3.9-2.3-5.3-2.7-1.1-.3-2 .1-2.9 1.2zm-4.2 6c.9-3.5 3.1-5 6-5 3.2 0 3.9 2.3 5.3 2.7 1.1.3 2-.1 2.9-1.2-.9 3.5-3.1 5-6 5-3.2 0-3.9-2.3-5.3-2.7-1.1-.3-2 .1-2.9 1.2z"
                fill="#38BDF8"
              />
            </svg>

            <!-- Node.js -->
            <svg v-else-if="item.id === 'nodejs'" viewBox="0 0 24 24" class="w-6 h-6">
              <polygon points="12,2.2 20.5,7.1 20.5,16.9 12,21.8 3.5,16.9 3.5,7.1" fill="#5FA04E" />
              <text
                x="12"
                y="14.7"
                text-anchor="middle"
                fill="#FFFFFF"
                font-family="system-ui, sans-serif"
                font-weight="800"
                font-size="8.2"
              >
                JS
              </text>
            </svg>

            <!-- PostgreSQL -->
            <svg v-else-if="item.id === 'postgresql'" viewBox="0 0 24 24" class="w-5 h-5 sm:w-6 sm:h-6">
              <ellipse cx="12" cy="6.5" rx="7.5" ry="3.2" fill="#4169E1" />
              <path d="M4.5 6.5v5.5c0 1.8 3.35 3.2 7.5 3.2s7.5-1.4 7.5-3.2V6.5" fill="none" stroke="#60A5FA" stroke-width="1.7" />
              <path d="M4.5 12v5.5c0 1.8 3.35 3.2 7.5 3.2s7.5-1.4 7.5-3.2V12" fill="none" stroke="#4169E1" stroke-width="1.7" />
            </svg>

            <!-- Docker -->
            <svg v-else-if="item.id === 'docker'" viewBox="0 0 24 24" class="w-6 h-6 sm:w-7 sm:h-7">
              <rect x="6" y="7" width="2.6" height="2.4" rx="0.4" fill="#2496ED" />
              <rect x="9.3" y="7" width="2.6" height="2.4" rx="0.4" fill="#2496ED" />
              <rect x="12.6" y="7" width="2.6" height="2.4" rx="0.4" fill="#2496ED" />
              <rect x="9.3" y="4" width="2.6" height="2.4" rx="0.4" fill="#2496ED" />
              <rect x="12.6" y="4" width="2.6" height="2.4" rx="0.4" fill="#2496ED" />
              <path
                d="M3 11.2h14.4c1.3 0 2.5-.6 3.1-1.5.5 1.1.3 2.5-.5 3.6-1.4 2.1-4.1 3.7-7.7 3.7C7.1 17 3.3 14.8 3 11.2z"
                fill="#2496ED"
              />
            </svg>

            <!-- AWS -->
            <svg v-else-if="item.id === 'aws'" viewBox="0 0 24 24" class="w-6 h-6 sm:w-7 sm:h-7">
              <text
                x="12"
                y="12.5"
                text-anchor="middle"
                fill="#F4F4F5"
                font-family="system-ui, sans-serif"
                font-weight="800"
                font-size="8.8"
              >
                aws
              </text>
              <path
                d="M4.5 15.5c4.5 2.7 10.2 2.7 14.8.2"
                fill="none"
                stroke="#FF9900"
                stroke-width="1.8"
                stroke-linecap="round"
              />
              <polygon points="19.5,14.2 20.6,17 17.8,16.5" fill="#FF9900" />
            </svg>
          </div>

          <!-- Tiny Active Marker Below Node (No clutter) -->
          <span
            class="mt-2 font-mono text-[10px] tracking-wide transition-colors duration-200"
            :class="activeIdx === idx ? 'text-alabaster font-semibold' : 'text-zinc-500'"
          >
            {{ item.name }}
          </span>
        </button>
      </div>
    </div>

    <!-- Live Focused Telemetry Readout Pill -->
    <div class="mt-4 flex justify-center">
      <div class="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-2 rounded-full bg-[#101016]/95 border border-white/[0.08] font-mono text-xs">
        <span
          class="w-2 h-2 rounded-full transition-colors duration-300"
          :style="{ backgroundColor: activeTech.accentHex, boxShadow: `0 0 10px ${activeTech.accentHex}` }"
        ></span>
        <span class="text-alabaster font-semibold">{{ activeTech.name }}</span>
        <span class="text-zinc-700">/</span>
        <span class="text-amber-400 uppercase text-[11px] tracking-wider">{{ activeTech.discipline }}</span>
        <span class="text-zinc-700 hidden sm:inline">&bull;</span>
        <span class="text-zinc-400 hidden sm:inline">{{ activeTech.detail }}</span>
      </div>
    </div>
  </section>
</template>
