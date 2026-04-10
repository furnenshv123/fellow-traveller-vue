import tailwindcss from "@tailwindcss/vite";
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/tailwind.css'],
  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},
      autoprefixer: {},

    },
  },
  vite: {
    plugins: [tailwindcss()]
  },
  modules: [
    '@nuxt/image',
    'shadcn-nuxt',
    '@tailwindcss/vite',
    '@tailwindcss/postcss',
    '@pinia/nuxt',
    ['@nuxtjs/google-fonts', {
        families: {
          
          Inter: {
            wght: [400, 500, 600, 700],
            ital: [400],
          }
        }
    }],
    '@nuxt/icon',
  ],
  shadcn: {

    componentDir: './components/ui'
  },
})