import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    coverage: { reporter: ['text', 'json-summary', 'html'] },
    include: ['tests/unit/**/*.test.ts'],
  },
});


