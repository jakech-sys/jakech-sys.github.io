import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { generateContent } from "./scripts/content";

const paths = generateContent();

export default defineConfig({
  ...(process.env["GITHUB_PAGES"] === "true" ? { nitro: false as const } : {}),
  vite: {
    build: {
      sourcemap: false,
    },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    pages: paths.map((path) => ({ path })),
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
  },
});
