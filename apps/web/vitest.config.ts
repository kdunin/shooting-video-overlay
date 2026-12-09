import { defineConfig } from "vitest/config";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Tests use this config instead of vite.config.ts: the devtools, Nitro and Start
// plugins there crash under Vitest's module runner ("module is not defined") and
// keep it from exiting.
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    tailwindcss(),
    viteReact({
      babel: {
        plugins: ["babel-plugin-react-compiler"],
      },
    }),
  ],
  test: {
    // Capped so test runs don't exhaust the shared dev box's memory (default: one worker per core).
    maxWorkers: 4,
    // The web app has no tests yet; an empty run must not fail the repo-wide `bun run test`.
    passWithNoTests: true,
  },
});
