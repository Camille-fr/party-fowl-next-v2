import path from "node:path";
import { rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cacheTargets = [
  ".next",
  path.join("node_modules", ".cache"),
  ".turbo"
];

async function removeCache(target) {
  const absolutePath = path.resolve(repoRoot, target);
  const relativePath = path.relative(repoRoot, absolutePath);

  if (!relativePath || relativePath.startsWith("..")) {
    throw new Error(`Skipping unsafe path: ${target}`);
  }

  await rm(absolutePath, { force: true, recursive: true });
  console.log(`Removed cache: ${target}`);
}

async function main() {
  for (const target of cacheTargets) {
    await removeCache(target);
  }
}

main().catch((error) => {
  console.error("Cache cleanup failed:", error);
  process.exit(1);
});
