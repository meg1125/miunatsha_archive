import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";

const contentRoot = "content";
const outputRoot = "dist/data";
const manifest = JSON.parse(await readFile(path.join(contentRoot, "media-manifest.json"), "utf8"));
const fileData = {};

const scheduleFiles = (await readdir(path.join(contentRoot, "schedule")))
  .filter(name => name.endsWith(".js"))
  .sort()
  .map(name => path.join(contentRoot, "schedule", name));

const sources = [
  path.join(contentRoot, "registry.js"), path.join(contentRoot, "site.js"),
  path.join(contentRoot, "pages/artist.js"), path.join(contentRoot, "pages/works.js"),
  path.join(contentRoot, "pages/schedule.js"), ...scheduleFiles,
  path.join(contentRoot, "pages/upcoming.js"), path.join(contentRoot, "pages/hashtags.js"),
  path.join(contentRoot, "pages/shows.js"),
  path.join(contentRoot, "pages/magazines.js"),
  path.join(contentRoot, "pages/news.js"), path.join(contentRoot, "brands/cezanne.js"),
  path.join(contentRoot, "brands/purra.js"), path.join(contentRoot, "brands/salisa.js"),
  path.join(contentRoot, "brands/vaseline.js"),
  path.join(contentRoot, "brands/other.js")
];

const context = vm.createContext({ window: {} });
for (const sourcePath of sources) {
  vm.runInContext(await readFile(sourcePath, "utf8"), context, { filename: sourcePath });
}
const source = context.window.MIU_ARCHIVE_CONTENT;

function mediaFor(key) {
  if (!key) return null;
  const dimensions = manifest[key];
  if (!dimensions) throw new Error(`Missing media manifest entry: ${key}`);
  return { key, ...dimensions };
}

function enrich(value) {
  if (Array.isArray(value)) return value.map(enrich);
  if (!value || typeof value !== "object") return value;
  const result = {};
  for (const [key, child] of Object.entries(value)) {
    if (["mediaKey", "posterMediaKey", "coverMediaKey"].includes(key)) continue;
    if (key === "coverImage" && typeof child === "string" && manifest[child]) continue;
    result[key] = enrich(child);
  }
  if (value.mediaKey) result.media = mediaFor(value.mediaKey);
  if (value.posterMediaKey) result.posterMedia = mediaFor(value.posterMediaKey);
  if (value.coverMediaKey) result.coverMedia = mediaFor(value.coverMediaKey);
  if (value.coverImage && manifest[value.coverImage]) result.coverMedia = mediaFor(value.coverImage);
  return result;
}

async function writeJson(relativePath, value) {
  const outputPath = path.join(outputRoot, relativePath);
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(value)}\n`);
  fileData[`./data/${relativePath}`] = value;
}

const brandSections = Object.values(source.brands);
const eventSections = Object.values(source.events || {});
const allBrandMaterials = brandSections.flatMap(section => section.materials || []);
const allEventMaterials = eventSections.flatMap(section => section.materials || []);
const pageMaterials = Object.values(source.pages).flatMap(page => (
  page && !Array.isArray(page) && Array.isArray(page.materials) ? page.materials : []
));
const eventCounts = new Map();
for (const material of allEventMaterials) {
  eventCounts.set(material.eventId, (eventCounts.get(material.eventId) || 0) + 1);
}

const events = (source.pages.schedule?.events || []).map(event => enrich({
  ...event, materialCount: eventCounts.get(event.id) || 0
}));
const partnerId = partner => partner.id || String(partner.en || partner.zh).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const partners = brandSections
  .flatMap(section => section.partners || (section.partner ? [section.partner] : []))
  .map(partner => ({ ...partner, id: partnerId(partner) }));
const partnerSummaries = partners.map(partner => ({
  ...partner,
  materialCount: allBrandMaterials.filter(item => (
    [partner.zh, partner.en].filter(Boolean).some(name => item.brandZh === name || item.brandEn === name)
  )).length
})).sort((a, b) => (b.since || "").localeCompare(a.since || ""));

const magazineIssues = (source.pages.magazines?.issues || []).map(issue => enrich({
  ...issue, materialCount: (issue.materials || []).length
}));

const eventsByYear = new Map();
for (const event of events) {
  const year = event.date.slice(0, 4);
  if (!eventsByYear.has(year)) eventsByYear.set(year, []);
  eventsByYear.get(year).push(event);
}
const eventYears = [...eventsByYear.entries()]
  .map(([year, entries]) => ({ year, count: entries.length }))
  .sort((a, b) => b.year.localeCompare(a.year));

await writeJson("site.json", {
  updatedAt: source.meta.updatedAt,
  artist: enrich(source.pages.artist), screenWorks: enrich(source.pages.works),
  eventYears,
  eventRefs: events.map(({ id, date, status, materialCount }) => ({ id, date, status, materialCount })),
  materials: enrich(pageMaterials), brandPartners: enrich(partnerSummaries),
  magazineIssues,
  upcoming: enrich(source.pages.upcoming || []), hashtags: enrich(source.pages.hashtags || [])
});

await writeJson("events/index.json", { years: eventYears });
for (const [year, yearEvents] of eventsByYear) {
  await writeJson(`events/${year}/index.json`, yearEvents);
  for (const event of yearEvents) {
    await writeJson(`events/${year}/${event.id}.json`, {
      event, materials: enrich(source.events[event.id]?.materials || [])
    });
  }
}

await writeJson("brands/index.json", enrich(partnerSummaries));
for (const section of brandSections) {
  for (const rawPartner of section.partners || (section.partner ? [section.partner] : [])) {
    const partner = { ...rawPartner, id: partnerId(rawPartner) };
    const names = [partner.zh, partner.en].filter(Boolean);
    const materials = (section.materials || []).filter(item => names.includes(item.brandZh) || names.includes(item.brandEn));
    await writeJson(`brands/${partner.id}.json`, { partner: enrich(partner), materials: enrich(materials) });
  }
}

const allMaterials = [...allBrandMaterials, ...allEventMaterials, ...pageMaterials];
const searchEntries = [
  ...events.map(event => ({
    id: event.id, kind: "event", titleZh: event.titleZh, titleEn: event.titleEn,
    text: [event.city, event.venue, event.noteZh, event.noteEn].filter(Boolean).join(" "),
    route: `#${event.status === "upcoming" ? "upcoming" : "schedule"}/${event.id}`
  })),
  ...magazineIssues.map(issue => ({
    id: issue.id, kind: "magazine", type: "text", titleZh: issue.labelZh || "", titleEn: issue.labelEn || "",
    text: [issue.magazineZh, issue.magazineEn, ...(issue.tags || [])].filter(Boolean).join(" "),
    route: `#magazines/${issue.id}`
  })),
  ...magazineIssues.flatMap(issue => (issue.materials || []).map(item => ({
    id: item.id, kind: "material", type: item.type,
    titleZh: item.titleZh || "", titleEn: item.titleEn || "",
    text: [issue.magazineZh, issue.labelZh, item.summaryZh, item.summaryEn, ...(item.tags || [])].filter(Boolean).join(" "),
    route: `#magazines/${issue.id}`
  }))),
  ...allMaterials.filter(item => item.category !== "news").map(item => {
    const partner = partners.find(entry => [entry.zh, entry.en].includes(item.brandZh) || [entry.zh, entry.en].includes(item.brandEn));
    return {
      id: item.id, kind: "material", type: item.type,
      titleZh: item.titleZh || "", titleEn: item.titleEn || "",
      text: [item.summaryZh, item.summaryEn, ...(item.tags || [])].filter(Boolean).join(" "),
      route: item.eventId ? `#schedule/${item.eventId}` : item.category === "brands" ? `#brands/${partner?.id || ""}` : `#${item.category}`
    };
  })
];
await writeJson("search-index.json", searchEntries);
await writeFile(path.join(outputRoot,"file-bundle.js"), `window.MIU_ARCHIVE_FILES=${JSON.stringify(fileData)};\n`);
console.log(`Built split JSON data for ${events.length} events and ${partners.length} brands.`);
