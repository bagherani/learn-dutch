export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  devtools: { enabled: false },
  css: ['~/assets/main.css'],
  app: {
    head: {
      title: 'Tulp · Learn Dutch | آموزش زبان هلندی',
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      meta: [
        { name: 'description', content: 'Step into Utrecht and practise real Dutch conversations with audio, voice replay and Persian and English translations.' },
        { name: 'apple-mobile-web-app-title', content: 'Tulp' },
      ],
    },
  },
})
