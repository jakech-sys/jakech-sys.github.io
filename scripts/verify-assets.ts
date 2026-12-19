import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export function verifyLocalPortrait(destination: string) {
  if (!existsSync(destination)) {
    throw new Error(
      `Authorized portrait not found at ${destination}. Restore the approved local image; builds do not fetch external assets.`,
    );
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  verifyLocalPortrait(resolve("public/images/profile/john-akech-portrait.jpg"));
  console.log("The authorized local portrait is available.");
}
