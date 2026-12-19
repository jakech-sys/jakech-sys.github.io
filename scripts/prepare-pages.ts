import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { generateContent } from "./content";
const root = fileURLToPath(new URL("../", import.meta.url));
export function preparePages(projectRoot = root) {
  const paths = generateContent(projectRoot);
  const candidates = ["dist/client", ".output/public", "dist/public"];
  const source = candidates
    .map((directory) => resolve(projectRoot, directory))
    .find((directory) =>
      paths.every((path) =>
        existsSync(resolve(directory, path === "/" ? "index.html" : `${path.slice(1)}/index.html`)),
      ),
    );
  if (!source)
    throw new Error(
      "Static export is incomplete: expected index.html for every published path. Review prerender logs.",
    );
  const destination = resolve(projectRoot, "dist-pages");
  // Replacing the artifact prevents removed pages from surviving a later release.
  rmSync(destination, { recursive: true, force: true });
  mkdirSync(destination, { recursive: true });
  cpSync(source, destination, { recursive: true });
  cpSync(resolve(source, "404/index.html"), resolve(destination, "404.html"));
  writeFileSync(resolve(destination, ".nojekyll"), "");
  return paths;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const paths = preparePages();
  console.log(`Prepared ${paths.length} independently hosted pages in dist-pages.`);
}
