import {defineConfig} from 'vitest/config'

export default defineConfig({test:{
  include:['tests/**/*.test.{ts,mts,mjs}'],
  testTimeout:30000,
  maxWorkers:2
}})
