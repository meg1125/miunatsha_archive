import { execFile } from "node:child_process";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const sourceRoot = process.argv[2] || "media-src";
const outputRoot = process.argv[3] || "public/assets/media";
const manifestPath = process.argv[4] || "content/media-manifest.json";
const widths = [480, 960, 1600];
const imagePattern = /\.(?:jpe?g|png)$/i;

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(entry => {
    const entryPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(entryPath) : [entryPath];
  }));
  return files.flat();
}

async function imageSize(file) {
  const { stdout } = await execFileAsync("magick", ["identify", "-format", "%w %h", file]);
  const [width, height] = stdout.trim().split(/\s+/).map(Number);
  return { width, height };
}

async function convert(file) {
  const relative = path.relative(sourceRoot, file);
  const parsed = path.parse(relative);
  const key = path.join(parsed.dir, parsed.name).split(path.sep).join("/");
  const outputBase = path.join(outputRoot, parsed.dir, parsed.name);
  const dimensions = await imageSize(file);
  await mkdir(path.dirname(outputBase), { recursive: true });

  for (const width of widths) {
    const targetWidth = Math.min(width, dimensions.width);
    await execFileAsync("cwebp", [
      "-quiet", "-mt", "-q", "84", "-metadata", "none",
      "-resize", String(targetWidth), "0", file,
      "-o", `${outputBase}-${width}.webp`
    ]);
  }

  return [key, dimensions];
}

const files = (await walk(sourceRoot)).filter(file => imagePattern.test(file));
const existingManifest = await readFile(manifestPath, "utf8").then(JSON.parse).catch(() => ({}));
const manifest = { ...existingManifest };

let completed = 0;
for (const file of files) {
  const [key, dimensions] = await convert(file);
  manifest[key] = dimensions;
  completed += 1;
  if (completed % 25 === 0 || completed === files.length) {
    console.log(`Converted ${completed}/${files.length} images`);
  }
}

await mkdir(path.dirname(manifestPath), { recursive: true });
await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Wrote ${manifestPath} with ${Object.keys(manifest).length} media entries.`);
