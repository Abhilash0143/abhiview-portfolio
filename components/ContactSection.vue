<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  selectedBanner: string
  selectedType: string
  prefillDetails: string
}>()

const emit = defineEmits<{
  (e: 'clearPlan'): void
  (e: 'toast', message: string): void
}>()

const senderName = ref('')
const senderEmail = ref('')
const inquiryType = ref(props.selectedType || 'Growth Engine')
const inquiryDetails = ref(props.prefillDetails || '')
const honeypot = ref('')
const isSubmitting = ref(false)
const submitStatus = ref<{ kind: 'success' | 'activation' | 'error'; text: string } | null>(null)
const fallbackMailtoHref = ref('')

watch(
  () => props.selectedType,
  (val) => {
    if (val) inquiryType.value = val
  },
)

watch(
  () => props.prefillDetails,
  (val) => {
    if (val && !inquiryDetails.value.trim()) {
      inquiryDetails.value = val
    }
  },
)

const planOptions = [
  { value: 'LaunchPad', label: 'LaunchPad' },
  { value: 'Growth Engine', label: 'Growth Engine' },
  { value: 'Sovereign Build', label: 'Sovereign Build' },
  { value: 'Sovereign Build + Care Lite', label: 'Sovereign Build + Care Lite' },
  { value: 'Revamp & Updates', label: 'Revamp & Updates' },
  { value: 'Bespoke Commerce & Apps', label: 'Commerce & Web Apps' },
]

const serviceOnlyOptions = [
  { value: 'UI/UX Design', label: 'UI/UX Design' },
  { value: 'Logo & Brand Identity', label: 'Logo & Brand Identity' },
  { value: 'Website Design', label: 'Website Design' },
  { value: 'Website & App Development', label: 'Web & App Development' },
  { value: 'Website Revamp & Care', label: 'Website Revamp & Care' },
  { value: 'Full-Time Engineering / Design Role', label: 'Full-Time Role' },
]

async function copyEmail() {
  const email = 'abhilashmoksha@gmail.com'
  try {
    await navigator.clipboard.writeText(email)
  } catch {
    const el = document.createElement('input')
    el.value = email
    document.body.appendChild(el)
    el.select()
    document.execCommand('copy')
    document.body.removeChild(el)
  }
  emit('toast', `Copied ${email}`)
}

async function handleInquirySubmit() {
  if (isSubmitting.value || honeypot.value) return

  isSubmitting.value = true
  submitStatus.value = null
  fallbackMailtoHref.value = ''

  const name = senderName.value.trim()
  const email = senderEmail.value.trim()
  const details = inquiryDetails.value.trim()
  const subject = `Portfolio Inquiry (${inquiryType.value}) from ${name}`

  const bodyFallback = `Name: ${name}\nEmail: ${email}\nPlan/Service: ${inquiryType.value}\n\nDetails:\n${details}`
  const mailtoUrl = `mailto:abhilashmoksha@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyFallback)}`

  const config = useRuntimeConfig()
  const accessKey = String(config.public.web3formsKey || '').trim()

  if (!accessKey) {
    fallbackMailtoHref.value = mailtoUrl
    submitStatus.value = {
      kind: 'activation',
      text: 'Almost ready: paste your free Web3Forms key into .env as NUXT_PUBLIC_WEB3FORMS_KEY and restart the server, or send directly via your mail app below.',
    }
    emit('toast', 'Web3Forms key needed in .env — Mail App ready below.')
    isSubmitting.value = false
    return
  }

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject,
        from_name: 'Portfolio Contact Form',
        name,
        email,
        replyto: email,
        plan_or_service: inquiryType.value,
        message: details,
        botcheck: false,
      }),
    })

    const data = await res.json().catch(() => ({}))

    if (res.ok && data?.success === true) {
      senderName.value = ''
      senderEmail.value = ''
      inquiryDetails.value = ''
      submitStatus.value = {
        kind: 'success',
        text: 'Message sent to abhilashmoksha@gmail.com! I will reply within 24 hours.',
      }
      emit('toast', 'Message sent to your inbox!')
    } else {
      throw new Error(typeof data?.message === 'string' ? data.message : `HTTP ${res.status}`)
    }
  } catch (err) {
    fallbackMailtoHref.value = mailtoUrl
    const reason = err instanceof Error ? err.message : 'Unable to reach Web3Forms'
    submitStatus.value = {
      kind: 'error',
      text: `Could not send automatically (${reason}). Your message is preserved; use your mail app below.`,
    }
    emit('toast', 'Send failed — Mail App fallback ready below.')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div id="page-contact" class="page-view">
    <section class="pt-6 sm:pt-14 pb-16 sm:pb-24 space-y-6 sm:space-y-10">
      <!-- Top Editorial Header -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-5 sm:pb-8 border-b border-white/[0.07]">
        <div class="max-w-2xl space-y-2 sm:space-y-3">
          <span class="font-mono text-xs uppercase tracking-[0.18em] text-amber-400 block">Contact</span>
          <h1 class="font-display text-3xl sm:text-5xl font-bold tracking-tight text-alabaster leading-[1.12]">
            Start a project or discuss a role.
          </h1>
          <p class="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Share your scope, chosen plan, or custom app requirements. Clear quote and timeline within 24 hours.
          </p>
        </div>

        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-zinc-900/90 border border-white/10 font-mono text-[11px] sm:text-xs text-zinc-300 self-start lg:self-end shrink-0">
          <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>Bengaluru, IN &bull; Replies within 24h</span>
        </div>
      </div>

      <!-- Mobile Quick-Tap Channels Bar (lg:hidden, gives instant access before scrolling) -->
      <div class="grid grid-cols-2 gap-2.5 lg:hidden">
        <button
          type="button"
          class="px-3.5 py-2.5 rounded-xl bg-[#111118] border border-white/[0.09] flex items-center justify-center gap-2 font-mono text-xs text-alabaster cursor-pointer active:scale-[0.98] transition-transform"
          @click="copyEmail"
        >
          <span class="w-2 h-2 rounded-full bg-amber-400 shrink-0"></span>
          <span>Copy Email</span>
        </button>
        <a
          href="tel:+918217846434"
          class="px-3.5 py-2.5 rounded-xl bg-[#111118] border border-white/[0.09] flex items-center justify-center gap-2 font-mono text-xs text-emerald-300"
        >
          <span class="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span>
          <span>Call / WhatsApp</span>
        </a>
      </div>

      <!-- Balanced 12-Col Bento Split (Form First on Mobile, 5/7 Split on Desktop) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        <!-- Left Column on Desktop / Second on Mobile (5 cols): Direct Channels & Social Icons -->
        <div class="lg:col-span-5 order-2 lg:order-1 space-y-4 sm:space-y-5">
          <!-- Primary Direct Channels -->
          <div class="obsidian-card rounded-3xl p-5 sm:p-6 space-y-3.5 sm:space-y-4">
            <span class="font-mono text-[11px] uppercase tracking-widest text-zinc-500 block">Direct Channels</span>

            <!-- Email Row -->
            <div class="p-3.5 sm:p-4 rounded-2xl bg-zinc-950/90 border border-white/[0.07] flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-400 flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="1.8"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div class="min-w-0">
                  <span class="font-mono text-[10px] uppercase text-zinc-500 block">Email</span>
                  <a href="mailto:abhilashmoksha@gmail.com" class="font-mono text-xs sm:text-sm text-alabaster hover:text-amber-400 transition-colors block truncate">
                    abhilashmoksha@gmail.com
                  </a>
                </div>
              </div>
              <button
                type="button"
                class="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 font-mono text-xs text-amber-400 transition-colors cursor-pointer shrink-0"
                @click="copyEmail"
              >
                Copy
              </button>
            </div>

            <!-- Phone / WhatsApp Row -->
            <a
              href="tel:+918217846434"
              class="p-3.5 sm:p-4 rounded-2xl bg-zinc-950/90 border border-white/[0.07] hover:border-emerald-400/40 flex items-center justify-between gap-3 transition-colors group"
            >
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="1.8"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div class="min-w-0">
                  <span class="font-mono text-[10px] uppercase text-zinc-500 block">Phone / WhatsApp</span>
                  <span class="font-mono text-xs sm:text-sm text-alabaster group-hover:text-emerald-300 transition-colors block truncate">
                    +91 82178 46434
                  </span>
                </div>
              </div>
              <span class="font-mono text-xs text-zinc-400 group-hover:text-emerald-300 shrink-0">&nearr;</span>
            </a>
          </div>

          <!-- Compact Icon-Led Social Bento Row -->
          <div class="obsidian-card rounded-3xl p-5 sm:p-6 space-y-3.5 sm:space-y-4">
            <span class="font-mono text-[11px] uppercase tracking-widest text-zinc-500 block">Profiles</span>

            <div class="grid grid-cols-3 gap-2.5 sm:gap-3">
              <!-- LinkedIn -->
              <a
                href="https://www.linkedin.com/in/abhilash-s-b742b4189"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                class="p-3 rounded-2xl bg-zinc-950/90 border border-white/[0.07] hover:border-sky-400/50 hover:bg-sky-400/10 text-zinc-300 hover:text-sky-300 flex flex-col items-center justify-center gap-1.5 transition-all"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
                  />
                </svg>
                <span class="font-mono text-[10px]">LinkedIn</span>
              </a>

              <!-- GitHub -->
              <a
                href="https://github.com/Abhilash0143"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                class="p-3 rounded-2xl bg-zinc-950/90 border border-white/[0.07] hover:border-white/40 hover:bg-white/10 text-zinc-300 hover:text-white flex flex-col items-center justify-center gap-1.5 transition-all"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                <span class="font-mono text-[10px]">GitHub</span>
              </a>

              <!-- Instagram -->
              <a
                href="https://www.instagram.com/1_as_4unique_3/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                class="p-3 rounded-2xl bg-zinc-950/90 border border-white/[0.07] hover:border-pink-400/50 hover:bg-pink-400/10 text-zinc-300 hover:text-pink-300 flex flex-col items-center justify-center gap-1.5 transition-all"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke-width="1.8" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" stroke-width="1.8" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke-width="2" stroke-linecap="round" />
                </svg>
                <span class="font-mono text-[10px]">Instagram</span>
              </a>
            </div>
          </div>

          <!-- Availability & Starting Anchor Summary -->
          <div class="rounded-2xl bg-charcoal border border-white/[0.07] p-5 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-mono text-[10px] uppercase text-zinc-500">Timezone &amp; Scope</span>
              <span class="font-mono text-[11px] text-amber-400 font-semibold">Starting at just &#8377;10,000</span>
            </div>
            <p class="text-xs text-zinc-400 leading-relaxed">
              Based in Bengaluru (IST) and collaborating cleanly with teams across IST, GMT, and EST.
            </p>
          </div>
        </div>

        <!-- Right Column on Desktop / First on Mobile (7 cols): Structured Inquiry Form -->
        <div class="lg:col-span-7 order-1 lg:order-2">
          <form class="obsidian-card rounded-3xl p-5 sm:p-8 space-y-4 sm:space-y-5" @submit.prevent="handleInquirySubmit">
            <input v-model="honeypot" type="text" name="_honey" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />

            <!-- Form Title Row -->
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3.5 sm:pb-4 border-b border-white/[0.07]">
              <div>
                <h2 class="font-display text-lg sm:text-xl font-bold text-alabaster">Send an Inquiry</h2>
                <p class="text-xs text-zinc-400 mt-0.5">Select your plan or service and share your brief.</p>
              </div>
              <span class="font-mono text-[10px] px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-zinc-300">
                Direct to Gmail
              </span>
            </div>

            <!-- Selected Plan Banner -->
            <div
              v-if="selectedBanner"
              id="selected-plan-banner"
              class="p-3 sm:p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between gap-3"
            >
              <div class="text-xs font-mono text-amber-300">
                Selected: <strong id="selected-plan-text" class="text-alabaster">{{ selectedBanner }}</strong>
              </div>
              <button type="button" class="font-mono text-[11px] text-zinc-400 hover:text-white cursor-pointer shrink-0" @click="emit('clearPlan')">
                Clear
              </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              <div>
                <label for="sender-name" class="block font-mono text-xs text-zinc-400 mb-1.5 sm:mb-2">Your Name</label>
                <input
                  id="sender-name"
                  v-model="senderName"
                  type="text"
                  required
                  placeholder="Alex Rivera"
                  class="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-zinc-950/90 border border-white/10 text-sm text-alabaster placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
              <div>
                <label for="sender-email" class="block font-mono text-xs text-zinc-400 mb-1.5 sm:mb-2">Email Address</label>
                <input
                  id="sender-email"
                  v-model="senderEmail"
                  type="email"
                  required
                  placeholder="alex@company.com"
                  class="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-zinc-950/90 border border-white/10 text-sm text-alabaster placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label for="inquiry-type" class="block font-mono text-xs text-zinc-400 mb-1.5 sm:mb-2">Plan or Service</label>
              <select
                id="inquiry-type"
                v-model="inquiryType"
                class="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-zinc-950/90 border border-white/10 text-sm text-alabaster focus:outline-none focus:border-amber-500 transition-colors"
              >
                <optgroup label="Website Plans">
                  <option v-for="opt in planOptions" :key="opt.value" :value="opt.value">
                    {{ opt.label }}
                  </option>
                </optgroup>
                <optgroup label="Services & Hiring">
                  <option v-for="opt in serviceOnlyOptions" :key="opt.value" :value="opt.value">
                    {{ opt.label }}
                  </option>
                </optgroup>
              </select>
            </div>

            <div>
              <label for="inquiry-details" class="block font-mono text-xs text-zinc-400 mb-1.5 sm:mb-2">Project Scope or Role Details</label>
              <textarea
                id="inquiry-details"
                v-model="inquiryDetails"
                rows="4"
                required
                placeholder="Tell me about your website, UI/UX, logo, or web app requirements..."
                class="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-zinc-950/90 border border-white/10 text-sm text-alabaster placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
              ></textarea>
            </div>

            <!-- Delivery Status Feedback Banner -->
            <div
              v-if="submitStatus"
              :class="[
                'p-4 rounded-xl border text-xs sm:text-sm space-y-2',
                submitStatus.kind === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-200'
                  : submitStatus.kind === 'activation'
                    ? 'bg-amber-500/10 border-amber-500/35 text-amber-200'
                    : 'bg-rose-500/10 border-rose-500/35 text-rose-200',
              ]"
            >
              <p>{{ submitStatus.text }}</p>
              <a
                v-if="fallbackMailtoHref"
                :href="fallbackMailtoHref"
                class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 text-zinc-950 font-semibold text-xs hover:bg-amber-400 transition-colors"
              >
                Open in Mail App &rarr;
              </a>
            </div>

            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-2 border-t border-white/[0.06]">
              <span class="font-mono text-[11px] sm:text-xs text-zinc-500 text-center sm:text-left">Sent to abhilashmoksha@gmail.com</span>
              <button
                type="submit"
                :disabled="isSubmitting"
                class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-zinc-950 font-semibold text-sm transition-colors cursor-pointer"
              >
                {{ isSubmitting ? 'Sending...' : 'Send Message →' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>
