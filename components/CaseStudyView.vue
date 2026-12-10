<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { ProjectKey } from './WorkSection.vue'

const props = defineProps<{
  projectKey: ProjectKey
}>()

const emit = defineEmits<{
  (e: 'back'): void
  (e: 'selectProject', key: ProjectKey): void
  (e: 'buildSimilar', title: string): void
}>()

const activeProcessIdx = ref(0)
const activeModuleIdx = ref(0)
const activeAusumFlow = ref<'inbound' | 'karigar' | 'audit'>('inbound')

watch(
  () => props.projectKey,
  () => {
    activeProcessIdx.value = 0
    activeModuleIdx.value = 0
  },
)

interface CaseStudyData {
  key: ProjectKey
  number: string
  shortTitle: string
  badge: string
  headline: string
  title: string
  subtitle: string
  role: string
  context: string
  status: string
  liveUrl?: string
  liveLabel?: string
  snapshotImage?: string
  repo?: string
  stats?: { value: string; label: string }[]
  challenge: string
  architecture: string
  moduleSectionTitle: string
  moduleSectionLead: string
  modules: {
    name: string
    tag: string
    summary: string
    techNote: string
  }[]
  process: {
    step: string
    phase: string
    duration: string
    narrative: string
    decisions: string[]
    artifacts: string[]
  }[]
  stack: string[]
  brandIdentity?: {
    title: string
    subtitle: string
    logoRationale: string
    showcaseImages: {
      src: string
      label: string
      caption: string
    }[]
    palette: {
      name: string
      hex: string
      meaning: string
    }[]
  }
}

const CASE_STUDIES: Record<ProjectKey, CaseStudyData> = {
  maruthi: {
    key: 'maruthi',
    number: '01',
    shortTitle: 'Maruthi Homoeo',
    badge: 'Client Project • Healthcare & Pharmacy',
    headline: 'Clinical trust, finally online.',
    title: 'Maruthi Homoeo Clinic & Pharmacy',
    subtitle:
      'Designed and built a mobile-first site for a 20-year-old Bengaluru homeopathic pharmacy and clinic, connecting local Google searches directly to WhatsApp prescription orders.',
    role: 'UI/UX, Brand, Frontend & Cloud Infra',
    context: 'Maruthi Homoeo Centre (Est. 2004, Bengaluru)',
    status: 'Live in Production',
    liveUrl: 'https://maruthihomoeo.com',
    liveLabel: 'maruthihomoeo.com',
    snapshotImage: '/projects/maruthi-site.jpg',
    repo: 'https://github.com/maruthihomoeo/Maruthi-Homoeo',
    challenge:
      'Maruthi Homoeo Centre had two decades of local reputation in Rajajinagar as an authorized distributor for German and Indian remedies, yet lacked a unified online storefront. Patients searching on mobile couldn’t easily verify clinic consultation timings, browse available remedy brands, or send prescription lists for courier delivery.',
    architecture:
      'Engineered a lightweight, zero-bloat web platform structured around clear patient intent: clinical credibility up front, scannable pharmacy categories in the middle, and one-tap WhatsApp/call inquiry flows throughout. Paired the frontend with MedicalClinic JSON-LD structured data and Cloudflare edge caching/DNS.',
    moduleSectionTitle: 'Every section a patient needs.',
    moduleSectionLead: 'Focused information hierarchy built for fast 4G browsing and instant prescription inquiries.',
    modules: [
      {
        name: 'Clinical Consultation Overview',
        tag: 'Patient Trust & Timings',
        summary:
          'Clearly communicates classical constitutional homoeopathic consultation services, practitioner expertise, and exact clinic visiting hours.',
        techNote: 'Structured semantic HTML sections with high-contrast typography and click-to-call / Google Maps triggers.',
      },
      {
        name: 'Retail & Wholesale Brand Showcase',
        tag: 'Authorized Stockist',
        summary:
          'Highlights genuine German and Indian homeopathic lines (Dr. Reckeweg, Willmar Schwabe, ADEL, and veterinary lines) so B2B and retail buyers verify authenticity immediately.',
        techNote: 'Responsive brand grid with optimized assets and scannable category grouping.',
      },
      {
        name: 'WhatsApp Prescription & Courier Flow',
        tag: 'Zero-Friction Conversion',
        summary:
          'Lets customers share prescription lists via WhatsApp directly from mobile for express courier dispatch across Bengaluru and pan-India.',
        techNote: 'Pre-formatted deep links and persistent mobile CTA placement without intrusive popups.',
      },
      {
        name: 'Technical SEO & JSON-LD Schema',
        tag: 'Local Search Discovery',
        summary:
          'Embedded structured healthcare & pharmacy metadata, canonical tags, and OpenGraph previews so local Google searches surface verified clinic details.',
        techNote: 'Valid JSON-LD MedicalClinic / Pharmacy schema, sitemap.xml, and semantic heading hierarchy.',
      },
      {
        name: 'Cloudflare DNS, SSL & Business Email',
        tag: 'Production Infrastructure',
        summary:
          'Configured end-to-end DNS routing, edge caching, strict HTTPS/TLS certificates, and custom domain email forwarding for zero-maintenance reliability.',
        techNote: 'Cloudflare DNS proxy, SSL/TLS Strict mode, and SPF/DKIM email routing.',
      },
    ],
    process: [
      {
        step: '01',
        phase: 'Discovery & Patient Journey Audit',
        duration: 'Days 1–2',
        narrative:
          'Interviewed the clinic owners to understand the exact questions patients ask before visiting or ordering medicines: clinic timings, authenticity of German brands, and whether medicines can be couriered across India.',
        decisions: [
          'Prioritized mobile-first layouts because local healthcare & map searches happen predominantly on phones.',
          'Replaced generic multi-step contact forms with direct WhatsApp prescription messaging and one-tap calling.',
          'Mapped retail vs. wholesale buyer intents so both audiences find relevant answers in under 10 seconds.',
        ],
        artifacts: ['Patient Intent Map', 'Sitemap & Copy Hierarchy', 'Brand Inventory List'],
      },
      {
        step: '02',
        phase: 'Brand Logo & UI/UX Design',
        duration: 'Days 3–5',
        narrative:
          'Crafted a custom logo and clinical visual identity rooted in cultural warmth and medical trust—combining Lord Hanuman’s signature saffron-orange with deep homeopathic green.',
        decisions: [
          'Chose Hanuman Saffron Orange directly from the client’s personal devotion and brand namesake ("Maruthi"), paired with Medical Emerald Green to symbolize natural remedies and healing.',
          'Built the heart-shaped "M" mark wrapping a geometric "H" and live heartbeat ECG pulse so the logo works cleanly across signboards, bottle labels, and favicons.',
          'Designed clear mobile action cues and dosage/brand trust bands for fast 4G scanning.',
        ],
        artifacts: ['Custom Brand Mark & Lockup', 'Color Psychology System', 'Responsive Wireframes'],
      },
      {
        step: '03',
        phase: 'Frontend Engineering & SEO',
        duration: 'Days 6–10',
        narrative:
          'Built lightweight, fast-rendering responsive pages paired with structured local healthcare SEO so Google accurately indexes clinic address, phone, and services.',
        decisions: [
          'Kept JavaScript footprint minimal so pages paint rapidly even on patchy 3G/4G connections.',
          'Implemented JSON-LD MedicalClinic schema, clean meta descriptions, and OpenGraph social cards.',
          'Verified accessibility landmarks, alt attributes, and semantic heading order.',
        ],
        artifacts: ['Production Frontend Build', 'MedicalClinic JSON-LD', 'OpenGraph & Sitemap'],
      },
      {
        step: '04',
        phase: 'Cloudflare DNS, SSL & Launch',
        duration: 'Days 11–12',
        narrative:
          'Configured custom domain DNS, strict SSL encryption, CDN caching rules, and business email routing—handing over a fast, low-maintenance production site.',
        decisions: [
          'Routed domain through Cloudflare CDN for global edge caching and DDoS protection.',
          'Configured SPF/DKIM records for reliable custom-domain email delivery.',
          'Verified canonical redirects and live search indexing post-launch.',
        ],
        artifacts: ['Cloudflare DNS & SSL Setup', 'Custom Domain Email Routing', 'Live Production Domain'],
      },
    ],
    stack: ['Brand Logo & Identity', 'UI/UX Design', 'Responsive HTML/CSS/JS', 'JSON-LD SEO', 'Cloudflare DNS & SSL'],
    brandIdentity: {
      title: 'Cultural Devotion Meets Clinical Care',
      subtitle:
        'A custom visual identity blending Lord Hanuman’s signature saffron-orange with the restorative calm of natural homeopathy.',
      logoRationale:
        'The open-heart silhouette forms an abstract “M” (Maruthi) that cradles a botanical-green “H” (Homoeo) bisected by an ECG heartbeat line. It brings together patient care, spiritual heritage, and clinical clarity in one compact mark.',
      showcaseImages: [
        {
          src: '/projects/maruthi-mark.jpg',
          label: 'Standalone Icon Mark',
          caption: 'Heart-contour “M” framing an architectural “H” and pulse line, designed to stay legible from clinic signboards down to 32px favicons.',
        },
        {
          src: '/projects/maruthi-lockup.webp',
          label: 'Primary Horizontal Lockup',
          caption: 'Dual-weight wordmark pairing grounded green typography (“MARUTHI”) with warm saffron-orange (“HOMOEO”).',
        },
      ],
      palette: [
        {
          name: 'Hanuman Saffron Orange',
          hex: '#EA580C',
          meaning:
            'Chosen directly from the founder’s deep personal devotion to Lord Hanuman (“Maruthi”). It gives the clinic auspicious warmth, energy, and instant recognition in the neighborhood.',
        },
        {
          name: 'Medical Emerald Green',
          hex: '#15803D',
          meaning:
            'Paired with saffron-orange to anchor medical credibility, symbolizing plant-based homeopathic remedies, purity, healing, and calm patient trust.',
        },
      ],
    },
  },

  ausum: {
    key: 'ausum',
    number: '04',
    shortTitle: 'Ausum Gold ERP',
    badge: 'Bluemoon Innovations • Internship ERP',
    headline: 'Operations, finally digitized.',
    title: 'Ausum — Gold Manufacturing Operations Dashboard',
    subtitle:
      'Built at Bluemoon Innovations for a leading gold jewellery manufacturer to digitize the entire operations floor—from client & store orders to automated weight audits to artisan (karigar) billing, eliminating manual errors and missed deadlines.',
    role: 'Software Engineer Intern (Mar – Jun 2026)',
    context: 'Bluemoon Innovations • Manufacturing ERP (NDA)',
    status: 'Production Floor Live',
    liveLabel: 'Private Manufacturing ERP • NDA',
    snapshotImage: '/projects/ausum-site.jpg',
    stats: [
      { value: '30%', label: 'Production Boost' },
      { value: '20%', label: 'Fewer Audit Errors' },
      { value: '15+', label: 'Modules Shipped' },
      { value: '0', label: 'Downtime' },
    ],
    challenge:
      'On a gold jewellery manufacturing floor, every gram of material and every karigar (artisan) handoff carries high financial stakes. Previously, external client orders, in-house store transfers, artisan outwork weights, and delivery commitments lived across disconnected paper ledgers and manual sheets—causing frequent weight audit discrepancies, billing disputes, and missed delivery dates.',
    architecture:
      'Contributed to a modular, role-based internal operations ERP that unifies inbound/outbound transaction modals, artisan output billing, real-time automated discrepancy audit trails, delivery date calendars, and bulk stock ledgers under strict RBAC governance.',
    moduleSectionTitle: 'Every module a manufacturer needs.',
    moduleSectionLead: 'Purpose-built floor workflows covering transactions, karigar billing, audits, and stock control.',
    modules: [
      {
        name: 'External & Store Transactions',
        tag: 'Orders & Gold Weight',
        summary:
          'Full transaction management for outside clients and the in-house store, tracking inbound/outbound movement, order status, exact gold weight, and complete timeline history.',
        techNote: 'Guided multi-step Inbound / Outbound transaction modals with validation against weight tolerances.',
      },
      {
        name: 'Artisan (Karigar) Output Tracking',
        tag: 'Production & Billing',
        summary:
          'Tracks each karigar’s daily production, making-charge billing, outwork assignments, and completion status so artisan payouts reconcile automatically with delivered pieces.',
        techNote: 'Per-artisan ledger views linking issued raw gold weight to finished piece returns and wastage allowances.',
      },
      {
        name: 'An Automated Audit Trail',
        tag: '-20% Audit Errors',
        summary:
          'Real-time immutable logs for every transaction, material movement, and weight discrepancy across shifts—directly driving a 20% drop in audit errors.',
        techNote: 'Event-level audit capture recording actor, timestamp, before/after weights, and discrepancy flags.',
      },
      {
        name: 'Delivery Date Calendar',
        tag: 'Deadlines & Workload',
        summary:
          'Promised client delivery dates visualized with overdue alerts and team-wise workload visibility so floor managers catch bottlenecks early.',
        techNote: 'Calendar & queue views highlighting due-today, upcoming, and overdue jobs per production team.',
      },
      {
        name: 'Stock Reports & Item Ledger',
        tag: 'Live Inventory & Bulk Import',
        summary:
          'Live stock reports, an item-wise movement ledger, and bulk spreadsheet import tooling for rapid data entry across gold purity & product categories.',
        techNote: 'Fast tabular filtering, category summaries, and validated bulk import pipelines.',
      },
      {
        name: 'Teams & Access Control',
        tag: 'RBAC Governance',
        summary:
          'Role-based access control separating owners, floor managers, and staff views so sensitive billing and audit controls remain strictly scoped.',
        techNote: 'Route-level and action-level permission guards aligned to manufacturing floor roles.',
      },
    ],
    process: [
      {
        step: '01',
        phase: 'Operations Floor Shadowing & Data Mapping',
        duration: 'Discovery',
        narrative:
          'Mapped how physical gold moves across the manufacturing floor: external orders arriving, raw material issued to karigars, store transfers, quality checks, and final billing. Paper slips were the root cause of 20%+ reconciliation delays.',
        decisions: [
          'Separated Inbound vs. Outbound transaction flows into explicit guided steps so floor staff never mix up store transfers with external client orders.',
          'Modelled exact gross weight, net weight, purity, and wastage fields as first-class validated entities rather than free-text notes.',
          'Defined clear role boundaries early (Owner, Manager, Floor Staff) to keep daily entry screens uncluttered.',
        ],
        artifacts: ['Floor Workflow Map', 'Weight & Transaction Schema', 'RBAC Permission Matrix'],
      },
      {
        step: '02',
        phase: 'Guided Modal & Ledger UX Design',
        duration: 'UI/UX Phase',
        narrative:
          'Designed an operational interface that non-technical floor staff could use quickly without training friction—replacing dense spreadsheets with clear Inbound/Outbound cards, status badges, and high-contrast numeric tables.',
        decisions: [
          'Built a focused step-by-step Transaction Modal (Inbound vs. Outbound) to prevent partial or mis-categorized entries.',
          'Used color-coded alert states on the Delivery Calendar so overdue orders stand out immediately during morning standups.',
          'Kept karigar output and billing tables scannable with sticky headers and summary totals.',
        ],
        artifacts: ['Transaction Modal Flows', 'Karigar & Audit Table Specs', 'Delivery Calendar UI'],
      },
      {
        step: '03',
        phase: 'Core Modules & Audit Engine Build',
        duration: 'Engineering',
        narrative:
          'Implemented and integrated modules across transactions, artisan tracking, bulk stock imports, and automated audit trail logging—ensuring every state mutation leaves a traceable record.',
        decisions: [
          'Wired automated audit logging directly into transaction & stock mutation handlers so discrepancies cannot bypass logs.',
          'Added bulk import validation for category and item-wise ledgers to onboard historical inventory rapidly.',
          'Built live stock report filters allowing managers to slice inventory by category, purity, and karigar.',
        ],
        artifacts: ['15+ Production Modules', 'Automated Audit Trail', 'Bulk Ledger Importer'],
      },
      {
        step: '04',
        phase: 'Floor Rollout & Zero-Downtime Verification',
        duration: 'Production',
        narrative:
          'Rolled out modules incrementally alongside existing operations with zero downtime—resulting in a 30% production throughput boost and 20% fewer audit errors.',
        decisions: [
          'Verified RBAC boundaries across owner, manager, and floor-staff test accounts before live switchover.',
          'Cross-checked automated ledger totals against historical manual books to build floor-team trust.',
          'Maintained 0 downtime during production transitions.',
        ],
        artifacts: ['RBAC Verification Suite', 'Reconciled Production Ledger', 'Zero-Downtime Launch'],
      },
    ],
    stack: ['Operations Dashboard', 'RBAC', 'Automated Audit Trail', 'Stock & Karigar Ledger'],
  },

  finance: {
    key: 'finance',
    number: '02',
    shortTitle: 'Finance Dashboard',
    badge: 'FinTech Analytics • Live on Vercel',
    headline: 'Cash-flow clarity, engineered.',
    title: 'Executive Finance & Cash-Flow Dashboard',
    subtitle:
      'A strictly typed TypeScript analytics workspace that converts raw multi-period financial transactions into clean KPI metrics, burn-rate insights, and interactive cash-flow visualizations.',
    role: 'Product Design & Frontend Engineering',
    context: 'Live Production Web App',
    status: 'Live on Vercel',
    liveUrl: 'https://finance-dashboard-abhilash.vercel.app/',
    liveLabel: 'finance-dashboard-abhilash.vercel.app',
    snapshotImage: '/projects/finance-site.png',
    repo: 'https://github.com/Abhilash0143/Finance-Dashboard',
    challenge:
      'Understanding cash-flow health from raw transaction tables is slow and error-prone. Founders and finance leads need immediate answers on net burn, revenue velocity, and category spend without writing spreadsheet pivot tables every week.',
    architecture:
      'Built around strict TypeScript data models and deterministic aggregation selectors—feeding clean executive KPI cards, interactive period filters, and responsive visual charts deployed on Vercel.',
    moduleSectionTitle: 'Every financial metric in focus.',
    moduleSectionLead: 'Type-safe aggregations paired with high-legibility executive UI.',
    modules: [
      {
        name: 'Executive KPI Summary Cards',
        tag: 'Revenue, Burn & Net Margin',
        summary:
          'Surfaces total inflows, outflows, net cash balance, and period-over-period comparisons right at the top of the workspace.',
        techNote: 'Memoized selectors computing deterministic totals and percentage deltas across selected periods.',
      },
      {
        name: 'Interactive Cash-Flow Visualizations',
        tag: 'Trend & Category Charts',
        summary:
          'Visualizes multi-month revenue vs. expense trends and category breakdowns so spending spikes are immediately obvious.',
        techNote: 'Responsive chart containers with clean axis scaling and hover tooltip clarity.',
      },
      {
        name: 'Strict TypeScript Ledger Engine',
        tag: 'Zero-Any Data Safety',
        summary:
          'Enforces compile-time guarantees across transaction records, currency formatting, and filter state transitions.',
        techNote: 'Strict TypeScript interfaces separating raw ledger entries from derived view-models.',
      },
      {
        name: 'Period & Category Filtering',
        tag: 'Instant Drill-Down',
        summary:
          'Lets users slice financial activity by quarter, month, or expense category without reloading or losing chart context.',
        techNote: 'Composable filter state driving both summary KPIs and detailed transaction tables.',
      },
    ],
    process: [
      {
        step: '01',
        phase: 'Financial Data Modeling',
        duration: 'Stage 01',
        narrative:
          'Defined clean TypeScript schemas for financial ledgers—explicitly separating income inflows, fixed/variable expenses, timestamps, and categories so downstream charts never deal with ambiguous types.',
        decisions: [
          'Enforced strict TypeScript interfaces for every ledger entry and aggregation output.',
          'Centralized currency formatting and percentage delta math into pure, testable utility functions.',
          'Structured sample datasets to mirror realistic multi-period business cash flows.',
        ],
        artifacts: ['TypeScript Ledger Interfaces', 'Aggregation Selectors', 'Formatting Utilities'],
      },
      {
        step: '02',
        phase: 'Visual Hierarchy & Executive UI',
        duration: 'Stage 02',
        narrative:
          'Designed a calm, high-legibility dashboard grid where KPIs sit at the top, primary cash-flow trends take center stage, and granular transaction rows stay accessible below.',
        decisions: [
          'Used clear positive/negative semantic color cues without overwhelming the eyes with neon clutter.',
          'Balanced card spacing and typography scale so large currency figures scan effortlessly.',
          'Designed responsive grid breakpoints so executives can inspect numbers cleanly on laptop or mobile.',
        ],
        artifacts: ['Dashboard Grid System', 'KPI Card Hierarchy', 'Responsive Breakpoint Spec'],
      },
      {
        step: '03',
        phase: 'Interactive Filtering & Charts',
        duration: 'Stage 03',
        narrative:
          'Connected timeframe and category controls to live chart visualizations and summary cards so every filter interaction updates the entire workspace smoothly.',
        decisions: [
          'Derived all KPI cards and chart bars from one shared filtered dataset to guarantee consistency.',
          'Kept state transitions synchronous and snappy with zero unnecessary re-renders.',
          'Added clear empty/filtered states when narrow filter combinations match fewer rows.',
        ],
        artifacts: ['Interactive Period Switcher', 'Chart Integration', 'Synced KPI & Table State'],
      },
      {
        step: '04',
        phase: 'Accuracy QA & Vercel Deployment',
        duration: 'Stage 04',
        narrative:
          'Cross-verified aggregated totals against raw ledger rows, checked responsive overflow on mobile screens, and deployed live to Vercel.',
        decisions: [
          'Validated rounding and net margin calculations across multi-period datasets.',
          'Tested responsive layout behavior across desktop, tablet, and narrow mobile widths.',
          'Configured automated Vercel deployment from GitHub.',
        ],
        artifacts: ['Calculation Audit', 'Responsive QA Pass', 'Live Vercel Deployment'],
      },
    ],
    stack: ['TypeScript', 'Data Visualization', 'State Management', 'Vercel CI/CD'],
  },

  ecommerce: {
    key: 'ecommerce',
    number: '03',
    shortTitle: 'E-Commerce Storefront',
    badge: 'E-Commerce • Live on Vercel',
    headline: 'Storefront UX built to convert.',
    title: 'E-Commerce Storefront & Shopping Experience',
    subtitle:
      'A responsive e-commerce web application engineered for fast product discovery, clean catalog filtering, reactive shopping cart state, and frictionless mobile checkout.',
    role: 'UI/UX Design & Frontend Development',
    context: 'Live E-Commerce Web App',
    status: 'Live on Vercel',
    liveUrl: 'https://e-commerce-project-abhilash.vercel.app/',
    liveLabel: 'e-commerce-project-abhilash.vercel.app',
    snapshotImage: '/projects/ecommerce-site.png',
    repo: 'https://github.com/Abhilash0143',
    challenge:
      'Modern shoppers expect instant filtering, clear product cards, and seamless cart updates without waiting on slow page reloads or fighting cluttered mobile navigation.',
    architecture:
      'Built a clean, component-driven storefront with reactive catalog filtering, responsive product detail views, live shopping cart state with subtotal math, and streamlined checkout flows.',
    moduleSectionTitle: 'Every step of the buyer journey.',
    moduleSectionLead: 'Designed from landing discovery to cart management and checkout completion.',
    modules: [
      {
        name: 'Product Catalog & Filtering',
        tag: 'Fast Discovery',
        summary:
          'Clean multi-column product grid with instant category filtering and clear price, title, and action hierarchy.',
        techNote: 'Client-side filter pipeline preserving smooth layout transitions across categories.',
      },
      {
        name: 'Product Detail & Variant UX',
        tag: 'Conversion Clarity',
        summary:
          'Focused product pages highlighting imagery, descriptions, pricing, and immediate add-to-cart feedback.',
        techNote: 'Reusable product view components with clean mobile image scaling.',
      },
      {
        name: 'Reactive Cart & Live Totals',
        tag: 'Zero-Reload State',
        summary:
          'Instant quantity increments, item removal, and live subtotal/item-count updates synchronized across the navbar and cart view.',
        techNote: 'Centralized reactive cart store with edge-case quantity guards.',
      },
      {
        name: 'Mobile-First Checkout Flow',
        tag: 'Responsive UX',
        summary:
          'Streamlined order summary and form flow tailored for thumb-friendly mobile checkout.',
        techNote: 'Responsive layout breakpoints and form validation deployed on Vercel.',
      },
    ],
    process: [
      {
        step: '01',
        phase: 'Storefront Flow & Catalog Planning',
        duration: 'Stage 01',
        narrative:
          'Mapped the complete shopper funnel—landing hero, category browsing, product detail inspection, cart review, and checkout—minimizing clicks from discovery to cart.',
        decisions: [
          'Kept category filters visible and accessible without burying products behind deep nested menus.',
          'Ensured cart count and quick access stay visible in the sticky header throughout browsing.',
          'Structured product data cleanly to support search, category filtering, and variant selection.',
        ],
        artifacts: ['Buyer Journey Map', 'Catalog Data Structure', 'Navigation Hierarchy'],
      },
      {
        step: '02',
        phase: 'Product Card & Cart UI Design',
        duration: 'Stage 02',
        narrative:
          'Designed balanced product cards with consistent image aspect ratios, scannable pricing, and tactile hover/focus states that feel fast and trustworthy.',
        decisions: [
          'Enforced uniform image aspect ratios so product grids stay aligned regardless of source image dimensions.',
          'Designed clear visual feedback when items are added to or updated in the cart.',
          'Crafted a clean mobile menu and cart drawer flow for smaller viewports.',
        ],
        artifacts: ['Product Card System', 'Cart & Checkout UI', 'Mobile Responsive Specs'],
      },
      {
        step: '03',
        phase: 'Cart State & Filtering Engineering',
        duration: 'Stage 03',
        narrative:
          'Implemented reactive catalog filtering and shopping cart state management handling duplicate item merges, quantity bounds, and live order subtotals.',
        decisions: [
          'Merged repeated "Add to Cart" clicks cleanly into quantity increments rather than duplicate rows.',
          'Computed item counts and subtotals reactively from a single source of truth.',
          'Handled empty-cart and no-filter-results states gracefully.',
        ],
        artifacts: ['Reactive Cart Store', 'Category Filter Logic', 'Checkout Summary'],
      },
      {
        step: '04',
        phase: 'Cross-Device QA & Vercel Launch',
        duration: 'Stage 04',
        narrative:
          'Tested browsing, cart mutations, and checkout responsiveness across desktop and mobile viewports and shipped live on Vercel.',
        decisions: [
          'Verified zero horizontal overflow across mobile, tablet, and desktop screen sizes.',
          'Tested rapid add/remove/quantity edge cases in the shopping cart.',
          'Deployed production bundle to Vercel.',
        ],
        artifacts: ['Cart Edge-Case QA', 'Mobile Layout Pass', 'Live Vercel Storefront'],
      },
    ],
    stack: ['E-Commerce UI', 'Cart State Management', 'Responsive Grid', 'Vercel'],
  },

  inventory: {
    key: 'inventory',
    number: '05',
    shortTitle: 'Inventory Ops',
    badge: 'Operations App • Vue.js',
    headline: 'Warehouse stock, zero guesswork.',
    title: 'Inventory & Inbound Operations System',
    subtitle:
      'A reactive Vue.js stock control and inbound shipment tracking dashboard engineered to replace error-prone manual spreadsheets with deterministic batch logging and low-stock alerts.',
    role: 'UI/UX Design & Vue.js Engineering',
    context: 'Operations Stock Control App',
    status: 'Open Source on GitHub',
    repo: 'https://github.com/Abhilash0143/Inventory-Management-System',
    challenge:
      'Warehouse and retail teams managing inbound stock on spreadsheets frequently suffer from overwritten rows, slow SKU lookups, and missed reorder thresholds that cause stockouts.',
    architecture:
      'Built a clean Vue.js CRUD workspace with deterministic inbound batch intake, instant multi-field SKU search, threshold-driven low-stock badges, and keyboard-friendly operator tables.',
    moduleSectionTitle: 'Every tool an operator needs.',
    moduleSectionLead: 'Fast, deterministic inventory workflows without spreadsheet friction.',
    modules: [
      {
        name: 'Inbound Shipment Batch Intake',
        tag: 'Deterministic CRUD',
        summary:
          'Structured inbound forms validate incoming SKU quantities and update inventory counts cleanly without manual cell edits.',
        techNote: 'Validated Vue reactive forms preventing negative or malformed stock adjustments.',
      },
      {
        name: 'Instant Multi-Field SKU Search',
        tag: 'Sub-Second Lookup',
        summary:
          'Operators can search immediately by SKU ID, product name, or category to inspect current stock on hand.',
        techNote: 'Computed reactive filtering across normalized inventory records.',
      },
      {
        name: 'Low-Stock Threshold Alerts',
        tag: 'Reorder Visibility',
        summary:
          'Automatically flags items dropping near or below minimum safety thresholds so teams reorder before stockouts occur.',
        techNote: 'Dynamic status computation comparing live quantity against per-SKU minimum thresholds.',
      },
      {
        name: 'Scannable Operations Table UI',
        tag: 'Warehouse Ergonomics',
        summary:
          'High-contrast tabular interface built for quick scanning and rapid daily stock adjustments.',
        techNote: 'Modular Vue components separating table rows, status badges, and intake controls.',
      },
    ],
    process: [
      {
        step: '01',
        phase: 'Spreadsheet Pain-Point Audit',
        duration: 'Stage 01',
        narrative:
          'Analyzed why manual warehouse spreadsheets fail during busy inbound shifts: accidental formula overwrites, missing threshold warnings, and slow scrolling through hundreds of rows.',
        decisions: [
          'Replaced raw cell editing with explicit inbound intake and dispatch actions.',
          'Added per-SKU minimum threshold fields so alerts happen automatically rather than by visual guesswork.',
          'Kept the primary workflow on one focused screen to minimize operator clicks.',
        ],
        artifacts: ['Operations Audit', 'SKU Data Model', 'Threshold Rules'],
      },
      {
        step: '02',
        phase: 'Operator Table & Alert UI',
        duration: 'Stage 02',
        narrative:
          'Designed an uncluttered operations table with clear monospace SKU codes, distinct status badges (Healthy vs. Low Stock), and accessible action controls.',
        decisions: [
          'Used monospace numerals for SKU codes and stock counts so columns align cleanly.',
          'Highlighted low-stock rows with high-contrast warning pills without turning the whole table red.',
          'Placed search and inbound intake controls right above the table.',
        ],
        artifacts: ['Table Component Spec', 'Status Badge System', 'Intake Form Layout'],
      },
      {
        step: '03',
        phase: 'Vue State & Search Implementation',
        duration: 'Stage 03',
        narrative:
          'Implemented modular Vue components for inventory listing, reactive search filtering, inbound batch updates, and stock deductions.',
        decisions: [
          'Centralized inventory mutations so stock counts cannot drop below zero.',
          'Kept search filtering instantaneous via Vue computed properties.',
          'Structured components cleanly for future backend API integration.',
        ],
        artifacts: ['Vue.js Components', 'Reactive Stock Store', 'SKU Search Filter'],
      },
      {
        step: '04',
        phase: 'Edge-Case Testing & Repo Packaging',
        duration: 'Stage 04',
        narrative:
          'Tested rapid stock updates, zero-stock boundaries, and search edge cases, then packaged the clean codebase on GitHub.',
        decisions: [
          'Verified zero-boundary guards and threshold transitions when stock crosses minimum levels.',
          'Checked responsive table scrolling on smaller screens.',
          'Published source code to GitHub.',
        ],
        artifacts: ['Boundary QA Checks', 'Responsive Table Pass', 'GitHub Repository'],
      },
    ],
    stack: ['Vue.js', 'Reactive State', 'CRUD Workflows', 'Operations UI'],
  },
}

const ORDERED_KEYS: ProjectKey[] = ['maruthi', 'finance', 'ecommerce', 'ausum', 'inventory']

const study = computed(() => CASE_STUDIES[props.projectKey])
const currentIndex = computed(() => ORDERED_KEYS.indexOf(props.projectKey))
const prevKey = computed(() => ORDERED_KEYS[(currentIndex.value - 1 + ORDERED_KEYS.length) % ORDERED_KEYS.length])
const nextKey = computed(() => ORDERED_KEYS[(currentIndex.value + 1) % ORDERED_KEYS.length])
</script>

<template>
  <div id="page-case-study" class="page-view pb-20">
    <!-- Sticky Sub-Header: Back to Work + Project Switcher -->
    <div class="pt-6 pb-5 border-b border-white/[0.07] flex flex-wrap items-center justify-between gap-4">
      <button
        type="button"
        class="inline-flex items-center gap-2 font-mono text-xs text-zinc-300 hover:text-amber-400 transition-colors cursor-pointer"
        @click="emit('back')"
      >
        <span>&larr;</span>
        <span>Back to Selected Work</span>
      </button>

      <div class="flex flex-wrap items-center gap-1.5">
        <button
          v-for="k in ORDERED_KEYS"
          :key="k"
          type="button"
          :class="[
            'px-2.5 py-1 rounded-lg font-mono text-[11px] transition-colors cursor-pointer',
            k === projectKey
              ? 'bg-amber-500 text-zinc-950 font-semibold'
              : 'bg-zinc-900/90 text-zinc-400 hover:text-white border border-white/[0.06]',
          ]"
          @click="emit('selectProject', k)"
        >
          {{ CASE_STUDIES[k].number }}. {{ CASE_STUDIES[k].shortTitle }}
        </button>
      </div>
    </div>

    <!-- =================================================================== -->
    <!-- 1. CASE STUDY HERO                                                  -->
    <!-- =================================================================== -->
    <section class="py-14 sm:py-16 border-b border-white/[0.06]">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-6 space-y-6">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-amber-500/30 font-mono text-xs text-amber-400">
            <span>{{ study.badge }}</span>
          </div>

          <h1 class="font-display text-4xl sm:text-5xl font-bold tracking-tight text-alabaster leading-[1.06]">
            {{ study.headline }}
          </h1>

          <div class="font-display text-lg font-medium text-amber-400/90">
            {{ study.title }}
          </div>

          <p class="text-sm sm:text-base text-zinc-400 leading-relaxed">
            {{ study.subtitle }}
          </p>

          <!-- Action Buttons -->
          <div class="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              class="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm transition-colors cursor-pointer"
              @click="emit('buildSimilar', study.title)"
            >
              Build Something Like This &rarr;
            </button>
            <a
              v-if="study.liveUrl"
              :href="study.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-alabaster font-mono text-xs transition-colors"
            >
              Open Live Site &nearr;
            </a>
            <a
              v-if="study.repo"
              :href="study.repo"
              target="_blank"
              rel="noopener noreferrer"
              class="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-300 hover:text-white font-mono text-xs transition-colors"
            >
              GitHub &nearr;
            </a>
          </div>
        </div>

        <!-- Right Hero Stage: Live Preview OR Interactive Workflow Stage -->
        <div class="lg:col-span-6">
          <!-- Interactive Live Snapshot Stage -->
          <div v-if="study.snapshotImage" class="rounded-2xl bg-[#08080A] border border-white/10 overflow-hidden shadow-2xl">
            <div class="px-4 py-2.5 bg-zinc-950 border-b border-white/[0.07] flex items-center justify-between gap-3">
              <div class="flex items-center gap-2 font-mono text-xs text-zinc-300">
                <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>{{ study.liveLabel }}</span>
              </div>
              <a
                v-if="study.liveUrl"
                :href="study.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="px-2.5 py-1 rounded bg-white/[0.06] font-mono text-[10px] text-zinc-200 hover:text-amber-400 transition-colors"
              >
                Open Live Site &nearr;
              </a>
            </div>

            <component
              :is="study.liveUrl ? 'a' : 'div'"
              :href="study.liveUrl || undefined"
              :target="study.liveUrl ? '_blank' : undefined"
              :rel="study.liveUrl ? 'noopener noreferrer' : undefined"
              class="group block relative w-full aspect-[16/10] min-h-[260px] max-h-[540px] bg-[#0B0B0F] overflow-hidden"
            >
              <img
                :src="study.snapshotImage"
                :alt="`${study.title} preview snapshot`"
                class="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div
                v-if="study.liveUrl"
                class="pointer-events-none absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#08080A]/90 via-[#08080A]/45 to-transparent flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <span class="font-mono text-xs text-amber-300 font-semibold">Launch live production site &nearr;</span>
              </div>
            </component>
          </div>

          <!-- Interactive Floor Flow Stage (Ausum Private ERP) -->
          <div v-else-if="study.key === 'ausum'" class="obsidian-card rounded-2xl p-6 space-y-5 border-amber-500/25">
            <div class="flex items-center justify-between">
              <span class="font-mono text-xs text-amber-400 uppercase tracking-wider">Interactive Floor Workflow</span>
              <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.05] text-zinc-400">Private ERP</span>
            </div>

            <div class="flex flex-wrap gap-1.5">
              <button
                type="button"
                :class="[
                  'px-3 py-1.5 rounded-lg font-mono text-xs cursor-pointer',
                  activeAusumFlow === 'inbound' ? 'bg-amber-500 text-zinc-950 font-semibold' : 'bg-zinc-900 text-zinc-300 border border-white/10',
                ]"
                @click="activeAusumFlow = 'inbound'"
              >
                01. Inbound / Outbound
              </button>
              <button
                type="button"
                :class="[
                  'px-3 py-1.5 rounded-lg font-mono text-xs cursor-pointer',
                  activeAusumFlow === 'karigar' ? 'bg-amber-500 text-zinc-950 font-semibold' : 'bg-zinc-900 text-zinc-300 border border-white/10',
                ]"
                @click="activeAusumFlow = 'karigar'"
              >
                02. Karigar Billing
              </button>
              <button
                type="button"
                :class="[
                  'px-3 py-1.5 rounded-lg font-mono text-xs cursor-pointer',
                  activeAusumFlow === 'audit' ? 'bg-amber-500 text-zinc-950 font-semibold' : 'bg-zinc-900 text-zinc-300 border border-white/10',
                ]"
                @click="activeAusumFlow = 'audit'"
              >
                03. Audit Trail
              </button>
            </div>

            <div class="p-4 rounded-xl bg-zinc-950/90 border border-white/[0.07] space-y-3 text-sm">
              <template v-if="activeAusumFlow === 'inbound'">
                <div class="font-display font-semibold text-alabaster">Guided Inbound &amp; Outbound Transaction Flow</div>
                <p class="text-xs text-zinc-400 leading-relaxed">
                  Operators pick Inbound (external client / raw stock return) or Outbound (store transfer / artisan issue), log exact gross &amp; net
                  gold weights, and attach the transaction directly to the order timeline.
                </p>
              </template>
              <template v-else-if="activeAusumFlow === 'karigar'">
                <div class="font-display font-semibold text-alabaster">Artisan Output &amp; Billing Reconciliation</div>
                <p class="text-xs text-zinc-400 leading-relaxed">
                  Links every outwork assignment to the assigned karigar, compares issued vs. returned weight, and calculates making charges without
                  manual paper slips.
                </p>
              </template>
              <template v-else>
                <div class="font-display font-semibold text-alabaster">Automated Discrepancy &amp; Audit Trail</div>
                <p class="text-xs text-zinc-400 leading-relaxed">
                  Every material movement and weight variance triggers a real-time audit log entry—reducing manual floor audit errors by 20%.
                </p>
              </template>
            </div>

            <div v-if="study.stats" class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              <div v-for="stat in study.stats" :key="stat.label" class="p-2.5 rounded-xl bg-white/[0.03] text-center">
                <div class="font-display font-bold text-lg text-amber-400">{{ stat.value }}</div>
                <div class="font-mono text-[10px] text-zinc-400">{{ stat.label }}</div>
              </div>
            </div>
          </div>

          <!-- Architecture Metadata Card (Inventory / Non-Iframe Repo) -->
          <div v-else class="obsidian-card rounded-2xl p-6 sm:p-7 space-y-5">
            <div class="font-mono text-xs uppercase tracking-wider text-sky-400">System Architecture Snapshot</div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div class="p-3 rounded-xl bg-zinc-950/80 border border-white/[0.06]">
                <span class="font-mono text-[10px] text-zinc-500 block">ROLE</span>
                <span class="text-xs text-zinc-200 font-medium">{{ study.role }}</span>
              </div>
              <div class="p-3 rounded-xl bg-zinc-950/80 border border-white/[0.06]">
                <span class="font-mono text-[10px] text-zinc-500 block">CONTEXT</span>
                <span class="text-xs text-zinc-200 font-medium">{{ study.context }}</span>
              </div>
              <div class="p-3 rounded-xl bg-zinc-950/80 border border-white/[0.06]">
                <span class="font-mono text-[10px] text-zinc-500 block">STATUS</span>
                <span class="text-xs text-amber-400 font-mono">{{ study.status }}</span>
              </div>
            </div>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tech in study.stack"
                :key="tech"
                class="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06] font-mono text-xs text-zinc-300"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Role / Context / Stack Metadata Bar -->
      <div class="mt-10 grid grid-cols-1 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-charcoal border border-white/[0.07]">
        <div>
          <span class="font-mono text-[10px] uppercase text-zinc-500 block">Role</span>
          <span class="text-xs sm:text-sm text-zinc-200 font-medium">{{ study.role }}</span>
        </div>
        <div>
          <span class="font-mono text-[10px] uppercase text-zinc-500 block">Context</span>
          <span class="text-xs sm:text-sm text-zinc-200 font-medium">{{ study.context }}</span>
        </div>
        <div>
          <span class="font-mono text-[10px] uppercase text-zinc-500 block">Status</span>
          <span class="text-xs sm:text-sm text-amber-400 font-mono">{{ study.status }}</span>
        </div>
        <div>
          <span class="font-mono text-[10px] uppercase text-zinc-500 block">Stack</span>
          <span class="text-xs text-zinc-300 font-mono">{{ study.stack.join(' • ') }}</span>
        </div>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- 2. PROBLEM & ARCHITECTURE                                           -->
    <!-- =================================================================== -->
    <section class="py-16 border-b border-white/[0.06]">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="obsidian-card rounded-3xl p-7 space-y-3">
          <span class="font-mono text-xs uppercase tracking-wider text-rose-400 block">01 / The Problem</span>
          <h2 class="font-display text-2xl font-bold text-alabaster">What wasn’t working</h2>
          <p class="text-sm sm:text-base text-zinc-400 leading-relaxed">{{ study.challenge }}</p>
        </div>

        <div class="obsidian-card rounded-3xl p-7 space-y-3 border-emerald-500/20">
          <span class="font-mono text-xs uppercase tracking-wider text-emerald-400 block">02 / The Architecture</span>
          <h2 class="font-display text-2xl font-bold text-alabaster">How it was solved</h2>
          <p class="text-sm sm:text-base text-zinc-300 leading-relaxed">{{ study.architecture }}</p>
        </div>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- 2B. BRAND IDENTITY, LOGO PICTURES & COLOR STORY (WHEN AVAILABLE)    -->
    <!-- =================================================================== -->
    <section v-if="study.brandIdentity" class="py-16 border-b border-white/[0.06] space-y-8">
      <div class="max-w-3xl">
        <span class="font-mono text-xs uppercase tracking-wider text-amber-400 block mb-2">Brand Identity &amp; Color Story</span>
        <h2 class="font-display text-2xl sm:text-4xl font-bold text-alabaster mb-2">
          {{ study.brandIdentity.title }}
        </h2>
        <p class="text-sm sm:text-base text-zinc-400 leading-relaxed">
          {{ study.brandIdentity.subtitle }}
        </p>
      </div>

      <!-- Logo Visual Gallery -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          v-for="imgItem in study.brandIdentity.showcaseImages"
          :key="imgItem.src"
          class="obsidian-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4"
        >
          <div class="rounded-2xl bg-white p-6 sm:p-8 flex items-center justify-center h-56 sm:h-64 overflow-hidden">
            <img :src="imgItem.src" :alt="imgItem.label" class="max-h-full max-w-full object-contain" />
          </div>
          <div class="space-y-1">
            <span class="font-mono text-[11px] uppercase tracking-wider text-amber-400 block">{{ imgItem.label }}</span>
            <p class="text-xs sm:text-sm text-zinc-300 leading-relaxed">{{ imgItem.caption }}</p>
          </div>
        </div>
      </div>

      <!-- Color Choice & Symbolism Rationale -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div class="lg:col-span-5 obsidian-card rounded-3xl p-6 sm:p-7 space-y-3">
          <span class="font-mono text-xs uppercase tracking-wider text-sky-400 block">Logo Symbolism</span>
          <h3 class="font-display text-xl font-bold text-alabaster">Why the M + H + Pulse Form</h3>
          <p class="text-sm text-zinc-300 leading-relaxed">{{ study.brandIdentity.logoRationale }}</p>
        </div>

        <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div
            v-for="swatch in study.brandIdentity.palette"
            :key="swatch.hex"
            class="obsidian-card rounded-3xl p-6 flex flex-col justify-between gap-4"
          >
            <div class="flex items-center gap-3.5">
              <div
                class="w-12 h-12 rounded-2xl border border-white/20 shrink-0 shadow-lg"
                :style="{ backgroundColor: swatch.hex }"
              ></div>
              <div>
                <div class="font-display text-base font-bold text-alabaster">{{ swatch.name }}</div>
                <div class="font-mono text-xs text-zinc-400 uppercase">{{ swatch.hex }}</div>
              </div>
            </div>
            <p class="text-xs sm:text-sm text-zinc-300 leading-relaxed">{{ swatch.meaning }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- 3. EVERY MODULE BUILT (STICKY EDITORIAL SPLIT)                      -->
    <!-- =================================================================== -->
    <section class="py-16 border-b border-white/[0.06]">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div class="lg:col-span-4 lg:sticky lg:top-24 space-y-3">
          <span class="font-mono text-xs uppercase tracking-wider text-amber-400 block">03 / Capabilities</span>
          <h2 class="font-display text-3xl sm:text-4xl font-bold text-alabaster leading-tight">
            {{ study.moduleSectionTitle }}
          </h2>
          <p class="text-sm text-zinc-400 leading-relaxed">{{ study.moduleSectionLead }}</p>
        </div>

        <div class="lg:col-span-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          <div
            v-for="(mod, idx) in study.modules"
            :key="mod.name"
            class="py-6 transition-colors cursor-pointer"
            @click="activeModuleIdx = idx"
          >
            <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
              <div class="sm:col-span-5">
                <span class="font-mono text-[10px] text-amber-400 uppercase block mb-1">{{ mod.tag }}</span>
                <h3 class="font-display text-lg font-semibold text-alabaster">{{ mod.name }}</h3>
              </div>
              <div class="sm:col-span-7 space-y-2">
                <p class="text-sm text-zinc-300 leading-relaxed">{{ mod.summary }}</p>
                <p
                  v-if="activeModuleIdx === idx"
                  class="text-xs font-mono text-sky-300 bg-sky-400/[0.07] border border-sky-400/20 rounded-lg px-3 py-2"
                >
                  Implementation: {{ mod.techNote }}
                </p>
                <span v-else class="font-mono text-[11px] text-zinc-500 block">Click to view implementation note &rarr;</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- 4. DEEP-DIVE INTERACTIVE BUILD PROCESS                              -->
    <!-- =================================================================== -->
    <section class="py-16 border-b border-white/[0.06]">
      <div class="mb-10">
        <span class="font-mono text-xs uppercase tracking-wider text-amber-400 block mb-2">04 / Engineering &amp; Design Process</span>
        <h2 class="font-display text-3xl sm:text-4xl font-bold text-alabaster">Step-by-Step Build Walkthrough</h2>
      </div>

      <div class="obsidian-card rounded-3xl p-6 sm:p-9 space-y-8">
        <!-- Step Selector -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            v-for="(stepItem, idx) in study.process"
            :key="stepItem.step"
            type="button"
            :class="[
              'p-4 rounded-2xl border text-left transition-all cursor-pointer',
              activeProcessIdx === idx
                ? 'bg-amber-500/15 border-amber-500/50 text-alabaster'
                : 'bg-zinc-950/70 border-white/[0.07] text-zinc-400 hover:text-zinc-200',
            ]"
            @click="activeProcessIdx = idx"
          >
            <div class="font-mono text-xs text-amber-400 mb-1">Step {{ stepItem.step }} &bull; {{ stepItem.duration }}</div>
            <div class="font-display text-sm sm:text-base font-semibold">{{ stepItem.phase }}</div>
          </button>
        </div>

        <!-- Detailed Stage Breakdown -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-white/[0.07]">
          <div class="lg:col-span-6 space-y-4">
            <div class="font-mono text-xs text-amber-400">
              Phase {{ study.process[activeProcessIdx].step }} &bull; {{ study.process[activeProcessIdx].duration }}
            </div>
            <h3 class="font-display text-2xl font-bold text-alabaster">
              {{ study.process[activeProcessIdx].phase }}
            </h3>
            <p class="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {{ study.process[activeProcessIdx].narrative }}
            </p>

            <div class="pt-2">
              <span class="font-mono text-[10px] uppercase tracking-wider text-zinc-500 block mb-2">Deliverables Shipped</span>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="art in study.process[activeProcessIdx].artifacts"
                  :key="art"
                  class="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06] font-mono text-xs text-zinc-200"
                >
                  {{ art }}
                </span>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 p-5 sm:p-6 rounded-2xl bg-zinc-950/85 border border-white/[0.07] space-y-3">
            <span class="font-mono text-xs uppercase tracking-wider text-sky-400 block">Key Decisions &amp; Tradeoffs</span>
            <ul class="space-y-3 text-sm text-zinc-300 leading-relaxed">
              <li v-for="decision in study.process[activeProcessIdx].decisions" :key="decision" class="flex items-start gap-2.5">
                <span class="text-amber-400 mt-0.5">&#10003;</span>
                <span>{{ decision }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- 5. CASE STUDY FOOTER NAVIGATION                                     -->
    <!-- =================================================================== -->
    <section class="pt-12 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
      <button
        type="button"
        class="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 font-mono text-xs text-zinc-300 text-center cursor-pointer"
        @click="emit('selectProject', prevKey)"
      >
        &larr; Prev: {{ CASE_STUDIES[prevKey].shortTitle }}
      </button>

      <button
        type="button"
        class="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm text-center cursor-pointer"
        @click="emit('buildSimilar', study.title)"
      >
        Build Something Similar &rarr;
      </button>

      <button
        type="button"
        class="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 font-mono text-xs text-zinc-300 text-center cursor-pointer"
        @click="emit('selectProject', nextKey)"
      >
        Next: {{ CASE_STUDIES[nextKey].shortTitle }} &rarr;
      </button>
    </section>
  </div>
</template>
