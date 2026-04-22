import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const rootDir = process.cwd();
const siteDir = path.join(rootDir, "site");
const indexPath = path.join(siteDir, "index.html");

const assetPatterns = [
  /(?:src|href|poster)=["']\/([^"'?#]+)["']/g,
  /url\((?:["'])?\/([^)"'?#]+)(?:["'])?\)/g,
];

async function exists(filePath) {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
}

const html = await readFile(indexPath, "utf8");
const referencedAssets = new Set();

for (const pattern of assetPatterns) {
  for (const match of html.matchAll(pattern)) {
    referencedAssets.add(match[1]);
  }
}

const missingAssets = [];

for (const asset of referencedAssets) {
  const assetPath = path.join(siteDir, asset);
  if (!(await exists(assetPath))) {
    missingAssets.push(asset);
  }
}

if (missingAssets.length > 0) {
  console.error("Missing site assets:");
  for (const asset of missingAssets) {
    console.error(`- ${asset}`);
  }
  process.exit(1);
}

console.log(`Validated ${referencedAssets.size} local asset references in site/index.html.`);
