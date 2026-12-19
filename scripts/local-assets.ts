import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import portrait from "../src/assets/john-akech-portrait.jpg.asset.json";

// Download the authorized portrait once; independent builds ship their own copy.
export async function downloadPortrait(destination: string, fetcher: typeof fetch = fetch) {
  if (existsSync(destination)) return;
  const url = new URL(
    portrait.url,
    "https://id-preview--49620758-216c-4cdb-91bf-455d986840cd.lovable.app",
  );
  const response = await fetcher(url);
  if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) {
    throw new Error(
      "Portrait download failed. Place your original photo at public/images/profile/john-akech-portrait.jpg and retry.",
    );
  }
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.length === 0) throw new Error("Portrait download returned an empty image.");
  mkdirSync(resolve(destination, ".."), { recursive: true });
  writeFileSync(destination, bytes);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await downloadPortrait(resolve("public/images/profile/john-akech-portrait.jpg"));
  console.log(
    "Local portrait is ready. Keep this authorized image in your independent repository.",
  );
}
