// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  build: {
    // transpile: ['@mypackage/core'],
  },
  runtimeConfig: {
    ctrl_1: 'Control variable for testing 1',
    public: {
      ctrl_2: 'Control variable for testing 2',
    },
  },
  // modules: ['@mypackage/core'],
  nitro: {
    externals: {
      // inline: ['@mypackage/core'],
    },
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
});
