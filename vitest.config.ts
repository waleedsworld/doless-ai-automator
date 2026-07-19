import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// Vitest configuration for unit + component tests (jsdom environment).
// E2E tests live under tests/e2e and are driven by Playwright, so they are
// explicitly excluded here to avoid Vitest trying to run them.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    // Forked pool is more robust than the default worker-thread pool in
    // constrained CI runners (avoids "worker exited unexpectedly").
    pool: "forks",
    setupFiles: ["./src/test/setup.ts"],
    css: false,
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    exclude: ["tests/e2e/**", "node_modules/**", "dist/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: [
        "src/lib/**",
        "src/hooks/use-mobile.tsx",
        "src/components/Navigation.tsx",
      ],
    },
  },
});
