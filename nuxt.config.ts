import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxtjs/color-mode'],

  runtimeConfig: {
    supabaseUrl: process.env.SUPABASE_URL || '',
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY || '',
    supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
    cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    cloudinaryApiKey: process.env.CLOUDINARY_API_KEY || '',
    cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET || '',
    adminEmail: process.env.ADMIN_EMAIL || 'admin',
    adminPassword: process.env.ADMIN_PASSWORD || '123456',
    adminSessionSecret: process.env.ADMIN_SESSION_SECRET || '',
    public: {
      siteUrl: process.env.SITE_URL || 'https://www.talaby.net',
    },
  },

  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'light',
  },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'ar',
        dir: 'rtl',
      },
      title: 'طلبي لصيانة الأجهزة المنزلية | Talaby Services',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'طلبي لصيانة الأجهزة المنزلية — مركز صيانة مستقل متخصص في صيانة الغسالات، الثلاجات، الديب فريزر، التكييفات، البوتاجازات، والميكروويف بالمنزل في الإسكندرية والدلتا.',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/jpeg', href: '/images/logo.jpg' },
      ],
      script: [
        {
          src: 'https://www.googletagmanager.com/gtag/js?id=AW-18205001366',
          async: true,
        },
        {
          innerHTML: `window.dataLayer = window.dataLayer || []; window.gtag = function(){window.dataLayer.push(arguments);}; window.gtag('js', new Date()); window.gtag('config', 'AW-18205001366');`,
        },
      ],
    },
  },
})
