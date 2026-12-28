import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

/* Component tests run in jsdom. Kept apart from vite.config.js so the site's build plugins stay out of the tests. */
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.js'],
    include: ['src/**/*.test.{js,jsx}'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
})
