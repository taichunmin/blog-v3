// https://nuxt.com/docs/api/configuration/nuxt-config

import tailwindcss from '@tailwindcss/vite'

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
    '@nuxtjs/color-mode',
    '@nuxtjs/google-fonts',
    '@nuxtjs/tailwindcss',
  ],

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1, shrink-to-fit=no',
      htmlAttrs: {
        lang: 'zh-Hant', // https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry
      },
      link: [
        { rel: 'shortcut icon', type: 'image/png', href: '/favicon.png' },
      ],
    },
  },

  nitro: {
    prerender: {
      autoSubfolderIndex: false,
    },
  },

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  css: ['~/assets/css/main.css'],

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