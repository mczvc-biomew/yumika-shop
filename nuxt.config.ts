// https://nuxt.com/docs/api/configuration/nuxt-config
// import pugPlugin from 'vite-plugin-pug'

import UnoCSS from 'unocss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-09-11',
  devtools: { enabled: false },

  srcDir: 'src/',
  app: {
    baseURL: '/yumika-shop'
  },

  modules: ['@unocss/nuxt', '@nuxtjs/i18n', '@vueuse/nuxt', '@nuxt/content', '@nuxtjs/mdc', '~/modules/content.ts',
    '@pinia/nuxt', '@nuxt/scripts', '@nuxt/image', '@nuxt/test-utils/module', 'nuxt-swiper'],

  // build: {
  //   transpile: ['gsap']
  // },

  components: {
    global: true,
    dirs: ["~/components"]
  },

  i18n: {
    baseUrl: '/',
    locales: [
      { name: "English", code: 'en', language: 'en', file: 'en.json' },
    ],
    defaultLocale: 'en',
    strategy: "prefix_except_default",
    langDir: "locales",
    vueI18n: './i18n/i18n.config.ts'
  },

  content: {
    experimental: {
      clientDB: true
    }
  },

  css: [
    '~/assets/css/main.css',
    '~/assets/css/fontawesome.min.css',
    '~/assets/css/eicons.css'
  ],

  vite: {
    plugins: [
    ],
    css: {
      preprocessorOptions: {
        less: {
          javascriptEnabled: true,
          nesting: true,
        },
        scss: {
          api: "modern",
          silenceDeprecations: ['legacy-js-api']
        }
      }
    }
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  
  unocss: {
    attributify: true,
    icons: true,
    components: false,
  
    shortcuts: [ 
      ['btn_default', 'px-4 py-1 rounded inline-block bg-teal-600 text-white cursor-pointer hover:bg-teal-700 disabled:cursor-default disabled:bg-gray-600 disabled:opacity-50'],      
      ['page-container', 'max-w-7xl mx-auto px-5 md:px-8'],
      ['section-title', 'text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900'],
      ['muted-text', 'text-sm text-neutral-500'],
      ['btn-primary', 'inline-flex items-center justify-center gap-2 bg-brand text-white px-6 py-3 rounded-full font-medium transition-all hover:bg-brand-dark hover:shadow-lg'],
      ['btn-outline', 'inline-flex items-center justify-center gap-2 border border-neutral-200 px-6 py-3 rounded-full font-medium transition-all hover:border-brand hover:text-brand'],
      ['product-card', 'group relative overflow-hidden rounded-2xl bg-neutral-50'],
    ]
  },

  nitro: {
    prerender: {
      routes: ["/sitemap.xml"],
    }
  },
  devServer: {
    port: 8000
  },
  ssr: true,


})
