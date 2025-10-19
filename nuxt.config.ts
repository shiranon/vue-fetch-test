// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  vite: {
    build: {
      sourcemap: true
    }
  },
  nitro: {
    sourceMap: true
  },
  ssr: false,
})
