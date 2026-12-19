import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { downloadPortrait } from "./local-assets";

const task = process.argv[2];
if (task !== "dev" && task !== "build") throw new Error("Expected dev or build.");
// Only independent local development writes the reusable source image.
if (task === "dev")
  await downloadPortrait(resolve("public/images/profile/john-akech-portrait.jpg"));
const result = spawnSync(
  process.execPath,
  ["node_modules/vite/bin/vite.js", task === "dev" ? "dev" : "build"],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      VITE_LOCAL_ASSETS: "true",
      ...(task === "build" ? { GITHUB_PAGES: "true" } : {}),
    },
  },
);
if (result.status !== 0) process.exit(result.status ?? 1);
if (task === "build") {
  const { preparePages } = await import("./prepare-pages");
  preparePages();
  await downloadPortrait(resolve("dist-pages/images/profile/john-akech-portrait.jpg"));
  console.log("Independent static site is ready in dist-pages; the portrait is self-hosted.");
}
