import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";

const dist = "dist";
const site = JSON.parse(await readFile(path.join(dist,"data/site.json"),"utf8"));
const app = await readFile(path.join(dist,"app.js"),"utf8");
const html = await readFile(path.join(dist,"index.html"),"utf8");

if (!site.artist || site.artist.name !== "Miu Natsha") throw new Error("Artist data is missing.");
if (!html.includes("file-bundle.js") || html.includes("content.bundle.js")) throw new Error("Index does not include the split-data file fallback.");
await access(path.join(dist,"data/file-bundle.js"));
if (!app.includes("Load more") || !app.includes("srcset=")) throw new Error("Responsive images or incremental loading is missing.");
if (app.includes('id: "albums"')) throw new Error("Obsolete albums route returned.");

async function exists(file) {
  await access(file);
}

function collectMedia(value, found = []) {
  if (Array.isArray(value)) value.forEach(item => collectMedia(item,found));
  else if (value && typeof value === "object") {
    if (value.key && Number.isFinite(value.width) && Number.isFinite(value.height)) found.push(value);
    Object.values(value).forEach(item => collectMedia(item,found));
  }
  return found;
}

const jsonFiles = [];
async function walk(directory) {
  for (const entry of await readdir(directory,{withFileTypes:true})) {
    const target = path.join(directory,entry.name);
    if (entry.isDirectory()) await walk(target);
    else if (target.endsWith(".json")) jsonFiles.push(target);
  }
}
await walk(path.join(dist,"data"));

const media = [];
for (const file of jsonFiles) collectMedia(JSON.parse(await readFile(file,"utf8")),media);
for (const item of media) {
  for (const width of [480,960,1600]) {
    await exists(path.join(dist,"assets/media",`${item.key}-${width}.webp`));
  }
}

for (const event of site.eventRefs) {
  const detailPath = path.join(dist,"data/events",event.date.slice(0,4),`${event.id}.json`);
  const detail = JSON.parse(await readFile(detailPath,"utf8"));
  if (detail.materials.length !== event.materialCount) throw new Error(`Material count mismatch: ${event.id}`);
}
for (const partner of site.brandPartners) {
  const detail = JSON.parse(await readFile(path.join(dist,"data/brands",`${partner.id}.json`),"utf8"));
  if (detail.materials.length !== partner.materialCount) throw new Error(`Brand count mismatch: ${partner.id}`);
}
for (let index = 1; index < site.brandPartners.length; index++) {
  const previous = site.brandPartners[index - 1].since || "";
  const current = site.brandPartners[index].since || "";
  if (previous < current) throw new Error("Brands are not sorted by collaboration start date.");
}

console.log(`Validated ${site.eventRefs.length} events, ${site.brandPartners.length} brands and ${new Set(media.map(item=>item.key)).size} responsive images.`);
