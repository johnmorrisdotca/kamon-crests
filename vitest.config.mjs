import { defineConfig } from "vitest/config";

export default defineConfig({
  // Many tests pass over every crest, so they grow with the catalogue; a hosted runner is several times slower than a desk.
  test: {
    include: ["src/**/*.test.{ts,js}"],
    testTimeout: 120_000,
    hookTimeout: 240_000,
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts", "demo/**/*.js", "scripts/**/*.{mjs,ts}"],
      exclude: ["**/*.test.*", "**/*.d.ts", "src/{crests,steps,data}/**", "scripts/fixtures/**", "scripts/test-helpers.ts"],
      reporter: ["text-summary", "json-summary", "html"],
      thresholds: { lines: 89, branches: 68, functions: 88, statements: 88 },
    },
  },
});
