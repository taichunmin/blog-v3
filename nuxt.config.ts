// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/ui',
  ],

  nitro: {
    prerender: {
      autoSubfolderIndex: false,
    },
  },

  content: {
    watch: { port: 4000, showURL: true },
    build: {
      markdown: {
        toc: { depth: 3, searchDepth: 3 },
        highlight: {
          langs: ['cpp', 'css', 'html', 'js', 'json', 'md', 'mdc', 'php', 'shell', 'sql', 'ts', 'vue', 'yaml'],
        },
      },
    },
  },
})