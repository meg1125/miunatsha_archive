import { readFile, readdir, writeFile } from "node:fs/promises";
import process from "node:process";

/* 每个活动一个物料文件，新增活动只需在 schedule/ 下建文件，无需修改本列表。 */
const scheduleSources = (await readdir("dist/data/schedule"))
  .filter(name => name.endsWith(".js"))
  .sort()
  .map(name => `dist/data/schedule/${name}`);

const sources = [
  "dist/data/registry.js",
  "dist/data/site.js",
  "dist/data/pages/artist.js",
  "dist/data/pages/works.js",
  "dist/data/pages/schedule.js",
  ...scheduleSources,
  "dist/data/pages/upcoming.js",
  "dist/data/pages/hashtags.js",
  "dist/data/pages/shows.js",
  "dist/data/pages/merch.js",
  "dist/data/pages/news.js",
  "dist/data/brands/cezanne.js",
  "dist/data/brands/purra.js",
  "dist/data/brands/salisa.js",
  "dist/data/brands/other.js",
  "dist/data/content.js"
];

const outputPath = "dist/data/content.bundle.js";
const sections = await Promise.all(sources.map(async path => {
  const source = await readFile(path,"utf8");
  return `/* source: ${path} */\n${source.trim()}\n`;
}));
const output = `/* 自动生成，请勿直接编辑。运行 npm run build:data 重新生成。 */\n\n${sections.join("\n")}`;

if (process.argv.includes("--check")) {
  let current = "";
  try { current = await readFile(outputPath,"utf8"); }
  catch { /* 由下面的比较统一报告。 */ }
  if (current !== output) {
    console.error("content.bundle.js 不是最新版本，请运行 npm run build:data");
    process.exit(1);
  }
} else {
  await writeFile(outputPath,output);
  console.log(`Generated ${outputPath} from ${sources.length} source files.`);
}
