// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      titleTemplate: "%s - 喵星",
      title: "喵星，Web3创作，区块链自媒体",
      charset: "utf-8",
      htmlAttrs: {
          lang: "zh-cn"
      },
      meta: [
        { name: "description", content: "喵星，Web3创作，区块链自媒体，Hive blockchain" },
        { name: "keywords", content: "喵星，Web3创作, 区块链自媒体，Hive blockchain" },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ]
    }
  },
  modules: ['@unocss/nuxt'],
  css: [
    '~/assets/style.css', 
  ],
  routeRules: {
    "/assets/**": { headers: { "cache-control": "s-maxage=0" } },
    "/api/**": {
      cors: true,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      }
    },
  },
  build: { transpile: ['naive-ui', "vueuc"] },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false }
})
