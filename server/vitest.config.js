import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/tests/**/*.test.js'],
    testTimeout: 30000,
    hookTimeout: 30000,
    globals: true,
    minWorkers: 1,
    maxWorkers: 1
  }
});
