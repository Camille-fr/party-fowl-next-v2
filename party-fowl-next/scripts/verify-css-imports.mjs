import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const tokensPath = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../src/styles/tokens.css",
);

if (!existsSync(tokensPath)) {
  console.error(
    "Required CSS file missing: src/styles/tokens.css. Run `pnpm dev` after creating the file.",
  );
  process.exit(1);
}
