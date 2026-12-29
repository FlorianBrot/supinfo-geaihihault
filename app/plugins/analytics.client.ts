import { inject } from '@vercel/analytics'

// Statistiques Vercel, sans cookies
export default defineNuxtPlugin(() => {
  inject({ mode: import.meta.dev ? 'development' : 'production' })
})
