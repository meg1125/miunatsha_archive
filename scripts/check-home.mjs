import fs from "node:fs";
import vm from "node:vm";

const html = fs.readFileSync("dist/index.html", "utf8");
const selectors = [...html.matchAll(/id="([^"]+)"/g)].map(match => `#${match[1]}`);
const makeNode = () => ({
  innerHTML: "", textContent: "", placeholder: "", dataset: {},
  style: {}, children: [], classList: { toggle() {}, add() {} },
  addEventListener() {}, setAttribute() {}, focus() {}, append(child) { this.children.push(child); },
  querySelector() { return null; }, showModal() {}, close() {}
});
const nodes = new Map(selectors.map(selector => [selector, makeNode()]));
nodes.set("#brandDetailMaterials", makeNode());
nodes.get("#materialTemplate").content = {
  cloneNode() {
    const parts = new Map();
    return { querySelector(selector) {
      if (!parts.has(selector)) parts.set(selector, makeNode());
      return parts.get(selector);
    } };
  }
};
const document = {
  title: "", documentElement: { lang: "" }, activeElement: { tagName: "BODY" },
  querySelector(selector) {
    return selector === ".dialog-head button" ? { setAttribute() {} } : nodes.get(selector) || null;
  },
  querySelectorAll() { return []; }, createElement() { return makeNode(); }, addEventListener() {}
};
const handlers = {};
const location = { hash: "#artist" };
const localStorage = { getItem() { return null; }, setItem() {} };
const context = vm.createContext({
  window: { localStorage, addEventListener(name, callback) { handlers[name] = callback; }, scrollTo() {} },
  document, location, localStorage, navigator: {}, Intl, Date, setTimeout, console
});

vm.runInContext(fs.readFileSync("dist/data/content.bundle.js", "utf8"), context, { filename: "content.bundle.js" });
vm.runInContext(fs.readFileSync("dist/app.js", "utf8"), context, { filename: "app.js" });

const nav = nodes.get("#categoryNav")?.innerHTML || "";
const home = nodes.get("#app")?.innerHTML || "";
if (!nav.includes("艺人档案") || !home.includes("Miu<span>Natsha</span>")) {
  throw new Error("首页导航或主体未生成");
}
console.log("Home initialized: navigation and artist content rendered.");

location.hash = "#brands/cezanne";
handlers.hashchange();
const galleries = nodes.get("#brandDetailMaterials").children.find(child => child.className === "brand-gallery-list")?.innerHTML || "";
if (!galleries.includes('class="brand-gallery brand-gallery--1"') ||
    !galleries.includes("EVERYDAY CEZANNE · 三种日常状态") ||
    !galleries.includes("官方以 SWEET DAY、WORKING DAY、FREE DAY") ||
    !galleries.includes("CEZANNE Poreless Fix Powder 产品预热")) {
  throw new Error("品牌单图尺寸或官方来源文案未正确渲染");
}
console.log("Brand gallery initialized: compact single images and source copy rendered.");

nodes.get("#brandDetailMaterials").children.length = 0;
location.hash = "#brands/salisa";
handlers.hashchange();
const salisaRecords = nodes.get("#brandDetailMaterials").children.find(child => child.className === "brand-record-list")?.innerHTML || "";
if (!salisaRecords.includes("HIDDEN GEMS FW26") ||
    !salisaRecords.includes("可颂与椒盐卷饼") ||
    !salisaRecords.includes("https://www.instagram.com/p/Dc5vNElE58w/")) {
  throw new Error("SALISA 官方帖子物料未正确渲染");
}
console.log("SALISA post initialized: summary and official source rendered.");

nodes.get("#brandDetailMaterials").children.length = 0;
location.hash = "#brands/purra";
handlers.hashchange();
const purraVideos = nodes.get("#brandDetailMaterials").children.find(child => child.className === "material-grid brand-visual-grid")?.children || [];
const videoCovers = purraVideos.map(card => card.querySelector(".material-cover").style.backgroundImage || "");
if (purraVideos.length !== 2 ||
    !videoCovers.some(cover => cover.includes("purra-finest-video-cover.png")) ||
    !videoCovers.some(cover => cover.includes("purra-stylish-wellness-video-cover.png"))) {
  throw new Error("PURRA 外部影片链接封面未正确渲染");
}
console.log("PURRA video links initialized: both cover images rendered.");
