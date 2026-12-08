// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({

  compatibilityDate: '2025-07-17',
  devtools: { enabled: false },
  nitro: {
    preset: 'cloudflare_module',
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
  },
  modules: ['@nuxtjs/tailwindcss', 'nuxt-primevue', '@pinia/nuxt'],
  runtimeConfig: {
    public: {
      web3formsKey: '',
    },
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
        class: 'scroll-smooth dark',
      },
      title: 'abhiview — Abhilash S. | Full-Stack Engineer & Designer',
      link: [
        { rel: 'icon', type: 'image/png', href: '/logos/abhiview-mark.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap',
        },
      ],
    },
  },
  primevue: {

  },
  tailwindcss: {
    exposeConfig: true,
  },

  alias: {
    '@utils': '/utils'
  },

  css: [
    '~/assets/css/main.css',
    'primeicons/primeicons.css',
  ],
  
})
