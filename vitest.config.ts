import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    {
      // omp-only subpath (src/om/inline-compaction.ts). Vite resolves literal
      // imports at transform time and would reject the whole module; leave it
      // to Node at call time, where Pi's package refuses it as on a Pi host.
      name: "omp-only-subpaths",
      enforce: "pre",
      resolveId(id) {
        if (id === "@earendil-works/pi-coding-agent/session/compact-modes") {
          return { id, external: true };
        }
      },
    },
  ],
  test: {
    globals: true,
    environment: "node",
    setupFiles: ["./tests/setup.ts"],
    testTimeout: 10000,
    include: ["tests/**/*.test.ts", "src/**/*.test.ts"],
  },
  resolve: {
    alias: [
      // Resolve .js → extension-less for our TypeScript source files
      {
        find: /\.js$/,
        replacement: "",
      },
    ],
  },
});
