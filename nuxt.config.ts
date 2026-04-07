// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@pinia/nuxt', '@nuxtjs/color-mode', '@nuxt/icon', '@nuxtjs/i18n', '@nuxt/eslint'],
  eslint: {
    config: {
      standalone: true,
      typescript: true,
    },
  },
  alias: {
    '@components': new URL('./app/components', import.meta.url).pathname,
  },
  i18n: {
    strategy: 'no_prefix',
    defaultLocale: 'en',
    detectBrowserLanguage: false,
    langDir: 'locales',
    locales: [
      {
        code: 'en',
        file: 'en.json',
        name: 'English',
      },
    ],
  },
  colorMode: {
    classSuffix: '',
  },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
})
