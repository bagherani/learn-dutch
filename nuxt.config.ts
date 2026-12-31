export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  devtools: { enabled: false },
  css: ['~/assets/main.css'],
  app: {
    head: {
      title: 'Tulp · Learn Dutch | آموزش زبان هلندی',
      meta: [
        { name: 'description', content: 'Practice everyday Dutch with short conversations, listening exercises and Persian and English translations.' },
        { name: 'theme-color', content: '#fafaf7' },
      ],
    },
  },
})
