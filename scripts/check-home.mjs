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
const salisaDetail = nodes.get("#app")?.innerHTML || "";
if (!salisaDetail.includes("合作开始") || !salisaDetail.includes("2026.09.02")) {
  throw new Error("SALISA 合作开始日期未正确渲染");
}
const salisaGallery = nodes.get("#brandDetailMaterials").children.find(child => child.className === "brand-gallery-list")?.innerHTML || "";
if (!salisaGallery.includes("HIDDEN GEMS FW26") ||
    !salisaGallery.includes("可颂与椒盐卷饼") ||
    !salisaGallery.includes("https://www.instagram.com/p/Dc5vNElE58w/") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-launch-collage.jpg") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-launch-croissant-tee.jpg") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-launch-portrait.jpg") ||
    !salisaGallery.includes("https://www.instagram.com/p/DcyS2ayATsa/") ||
    !salisaGallery.includes("两套造型") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-look1-doorway.jpg") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-look2-pink-sweatshirt-full.jpg") ||
    !salisaGallery.includes("https://www.instagram.com/p/Dcc2UXsxtgb/") ||
    !salisaGallery.includes("Coming soon") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-teaser-trench-front.jpg") ||
    !salisaGallery.includes("https://www.instagram.com/p/DcdeuiLkXsS/") ||
    !salisaGallery.includes("橱窗剪影预告") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-teaser-storefront-1.jpg") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-teaser-storefront-2.jpg") ||
    !salisaGallery.includes("https://www.instagram.com/p/DcfUbHKRp22/") ||
    !salisaGallery.includes("条纹造型预告") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-teaser-shirt.jpg") ||
    !salisaGallery.includes("https://www.instagram.com/p/DcnPkXPROiY/") ||
    !salisaGallery.includes("风衣面料预告") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-teaser-trench-back.jpg") ||
    !salisaGallery.includes("https://www.instagram.com/p/Dcvga_Tk6xX/") ||
    !salisaGallery.includes("面料细节预告") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-teaser-details-1.jpg") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-teaser-details-2.jpg") ||
    !salisaGallery.includes("https://www.instagram.com/p/DcynlFbn_fl/") ||
    !salisaGallery.includes("Look 3 / Look 4") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-look3-pink-shirt-coat-1.jpg") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-look4-beige-jacket-3.jpg") ||
    !salisaGallery.includes("https://www.instagram.com/p/Dc0AsjADfQU/") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-look5-jumpsuit-10.jpg") ||
    !salisaGallery.includes("https://www.instagram.com/p/Dc0jBA3AbsJ/") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-look6-tank-latte-9.jpg") ||
    !salisaGallery.includes('class="brand-gallery-item is-landscape"') ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-teaser-storefront-1.jpg") ||
    !salisaGallery.includes("https://www.instagram.com/p/Dc74CQCEUyy/") ||
    !salisaGallery.includes("Oversized Shirt / Herringbone Coat") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-shirt-coat-oversized.jpg") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-shirt-coat-dart.jpg") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-shirt-coat-herringbone-3.jpg") ||
    !salisaGallery.includes("https://www.instagram.com/p/Dc8N9zBjIox/") ||
    !salisaGallery.includes("MAXI DRESS MN FW26 CURVED WAIST") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-maxi-dress-front.jpg") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-maxi-dress-back.jpg") ||
    !salisaGallery.includes("salisa-hidden-gems-fw26-maxi-dress-side.jpg") ||
    !salisaGallery.includes("https://www.instagram.com/p/Dc-v5Vckdp1/") ||
    !salisaGallery.includes("Many Hidden Gems to discover") ||
    !salisaGallery.includes("salisa-hidden-gems-knit-drape-back-1.jpg") ||
    !salisaGallery.includes("salisa-hidden-gems-camel-cropped-trench.jpg")) {
  throw new Error("SALISA 图片合集未正确渲染");
}
const salisaVideo = nodes.get("#brandDetailMaterials").children.find(child => child.className === "material-grid brand-visual-grid")?.children || [];
const salisaVideoCovers = salisaVideo.map(card => card.querySelector(".material-cover")?.style?.backgroundImage || "");
if (salisaVideo.length !== 2 ||
    !salisaVideo.every(card => card.querySelector(".cover-mark")?.textContent?.includes("▶")) ||
    !salisaVideoCovers.some(cover => cover.includes("salisa-hidden-gems-video-cover.jpg")) ||
    !salisaVideoCovers.some(cover => cover.includes("salisa-hidden-gems-video-our-hidden-gem-cover.jpg"))) {
  throw new Error("SALISA 视频物料或封面未正确渲染");
}
console.log("SALISA photo sets initialized: thirteen galleries, video and sources rendered.");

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
