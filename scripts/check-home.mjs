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
if (nav.includes("影像相册") || context.window.MIU_ARCHIVE_CONTENT.pages.albums ||
    context.window.MIU_ARCHIVE_DATA.materials.some(item => item.category === "albums")) {
  throw new Error("影像相册页面或数据仍存在");
}
location.hash = "#albums";
handlers.hashchange();
if (!(nodes.get("#app")?.innerHTML || "").includes("Miu<span>Natsha</span>")) {
  throw new Error("已删除的影像相册路由未回退到首页");
}
console.log("Home initialized: albums page removed and obsolete route falls back to home.");

const xiaomiPartner = context.window.MIU_ARCHIVE_DATA.brandPartners.find(item => item.id === "xiaomi");
if (!xiaomiPartner || xiaomiPartner.zh !== "Xiaomi" || xiaomiPartner.en !== "Xiaomi" ||
    !xiaomiPartner.coverImage || !fs.existsSync(`dist/${xiaomiPartner.coverImage.replace(/^\.\//, "")}`)) {
  throw new Error("Xiaomi 品牌资料或封面缺失");
}
location.hash = "#brands";
handlers.hashchange();
const brandsIndex = nodes.get("#app")?.innerHTML || "";
if (!brandsIndex.includes("Xiaomi") || !brandsIndex.includes("xiaomi-18-pro-series-red-phone-white-halter-mirror-reflection.jpg")) {
  throw new Error("Xiaomi 未出现在品牌合作目录或封面未更新");
}
location.hash = "#brands/xiaomi";
handlers.hashchange();
const xiaomiDetail = nodes.get("#app")?.innerHTML || "";
if (!xiaomiDetail.includes("<h1>Xiaomi</h1>") || !xiaomiDetail.includes("合作品牌")) {
  throw new Error("Xiaomi 品牌详情页未正确渲染");
}
console.log("Xiaomi brand initialized: directory card and detail route rendered.");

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

const salisaLaunch = context.window.MIU_ARCHIVE_CONTENT.pages.schedule.events.find(item => item.id === "salisa-miu-launch-2026-09-04");
if (!salisaLaunch || salisaLaunch.date !== "2026-09-04" ||
    !salisaLaunch.coverImage.includes("2026-09-04_salisa.jpeg")) {
  throw new Error("SALISA 官方行程活动日期或封面未正确更新");
}
console.log("SALISA schedule event verified: 2026-09-04 with matching cover.");

const scheduleEvents = context.window.MIU_ARCHIVE_CONTENT.pages.schedule.events;
const brokenCovers = scheduleEvents
  .filter(item => item.coverImage)
  .filter(item => !fs.existsSync(`dist/${item.coverImage.replace(/^\.\//, "")}`));
if (brokenCovers.length) {
  throw new Error(`行程封面图缺失: ${brokenCovers.map(item => item.id).join(", ")}`);
}
console.log(`Schedule covers verified: ${scheduleEvents.filter(item => item.coverImage).length} images all present.`);

if (scheduleEvents.some(item => item.id === "pls-love-promotion-2026-10-14") ||
    fs.existsSync("dist/assets/media/events/2026-10-14_dianming")) {
  throw new Error("10/14 PLS Love 宣传活动或其素材仍未删除");
}
console.log("Removed event verified: 10/14 PLS Love promotion fully deleted.");

const iconsiamMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "iconsiam-loy-krathong-2026-11-24");
const iconSources = new Set(["https://x.com/kauw_brotchen/status/2125227052597227562", "https://x.com/mstarnewsth/status/2125176668319080534"]);
const invalidIconsiam = iconsiamMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  !iconSources.has(item.sourceUrl) ||
  !item.linkZh?.includes("图片来源"));
if (iconsiamMaterials.length !== 13 || invalidIconsiam.length) {
  throw new Error("ICONSIAM 11/24 图片卡片数量、图片文件或来源标注有误");
}
console.log("ICONSIAM 11/24 materials verified: 13 images from two posts with source credit.");

nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/iconsiam-loy-krathong-2026-11-24";
handlers.hashchange();
const eventGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!eventGallery.includes("brand-gallery--4") ||
    !eventGallery.includes("图片合集 · 11 张") ||
    !eventGallery.includes("LNM NOPPAMAS ICONSIAM") ||
    !eventGallery.includes("图片来源：Kauw_Brotchen 的帖子") ||
    !eventGallery.includes("https://x.com/kauw_brotchen/status/2125227052597227562") ||
    !eventGallery.includes("图片合集 · 2 张") ||
    !eventGallery.includes("ICONSIAM THAICONIC LOY KRATHONG 2026") ||
    !eventGallery.includes("图片来源：Mstar News 的帖子") ||
    !eventGallery.includes("https://x.com/mstarnewsth/status/2125176668319080534") ||
    (eventGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 2 ||
    (eventGallery.match(/class="brand-gallery-item/g) || []).length !== 13) {
  throw new Error("11/24 活动图集卡片未按帖子聚合或两个来源标注有误");
}
console.log("ICONSIAM event page verified: two gallery cards (11 + 2 images) with source credit.");

const longchampMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "longchamp-green-popup-2026-11-18");
const longchampSource = "https://x.com/goldenhour_m7/status/2122978570213675506";
const weiboSourceA = "https://weibo.com/8404280456/RrZma9uF0";
const weiboSourceB = "https://weibo.com/8404280456/RrXrLr1nc";
const invalidLongchamp = longchampMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![longchampSource, "https://x.com/lenamiu_ch3/status/2122950404644462607", weiboSourceA, weiboSourceB].includes(item.sourceUrl) ||
  !item.linkZh?.includes("图片来源"));
if (longchampMaterials.length !== 16 || invalidLongchamp.length) {
  throw new Error("11/18 LONGCHAMP 物料数量、图片文件或来源标注有误");
}
const weiboMaterials = longchampMaterials.filter(item => [weiboSourceA, weiboSourceB].includes(item.sourceUrl));
if (weiboMaterials.length !== 11 || weiboMaterials.some(item => item.titleZh || item.titleEn)) {
  throw new Error("无特殊标题的帖子不应硬凑标题");
}
const landscapeMaterials = longchampMaterials.filter(item => item.orientation === "landscape");
if (landscapeMaterials.length !== 1 || landscapeMaterials[0].sourceUrl !== weiboSourceB) {
  throw new Error("11/18 横图未标记 orientation");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/longchamp-green-popup-2026-11-18";
handlers.hashchange();
const longchampGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!longchampGallery.includes("图片合集 · 4 张") ||
    !longchampGallery.includes("LONGCHAMP GREEN POP-UP SIAM PARAGON") ||
    !longchampGallery.includes("图片来源：GoldenHour_M7 的帖子") ||
    !longchampGallery.includes(longchampSource) ||
    !longchampGallery.includes("图片来源：LenaMiu_CH3 的帖子") ||
    !longchampGallery.includes("https://x.com/lenamiu_ch3/status/2122950404644462607") ||
    !longchampGallery.includes("图片来源：NOBOUNDS丨无边界_MIU 的微博") ||
    !longchampGallery.includes(weiboSourceA) ||
    !longchampGallery.includes(weiboSourceB) ||
    longchampGallery.includes("#MiuNatsha#") ||
    (longchampGallery.match(/<strong>/g) || []).length !== 2 ||
    (longchampGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 4 ||
    !longchampGallery.includes("图片合集 · 9 张") ||
    !longchampGallery.includes('class="brand-gallery brand-gallery--1"') ||
    !longchampGallery.includes('class="brand-gallery brand-gallery--4"') ||
    (longchampGallery.match(/class="brand-gallery-item/g) || []).length !== 16 ||
    (longchampGallery.match(/is-landscape/g) || []).length !== 1) {
  throw new Error("11/18 活动图集卡片未正确聚合或来源标注有误");
}
console.log("LONGCHAMP 11/18 event verified: four gallery cards (4 + 1 + 2 + 9 images) with source credit.");

const calendarMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "ch3-calendar-signing-2026-11-17");
const calendarSource = "https://x.com/saowhyy_/status/2122954792754712696";
const calendarSourceB = "https://x.com/xiaobu_wakaka/status/2122908124013351189";
const invalidCalendar = calendarMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![calendarSource, calendarSourceB].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源"));
if (calendarMaterials.length !== 16 || invalidCalendar.length) {
  throw new Error("11/17 台历签售物料数量、图片文件或来源标注有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/ch3-calendar-signing-2026-11-17";
handlers.hashchange();
const calendarGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!calendarGallery.includes("图片合集 · 7 张") ||
    !calendarGallery.includes("图片合集 · 9 张") ||
    !calendarGallery.includes("LENAMIU CH3 CALENDAR") ||
    !calendarGallery.includes("图片来源：SaoWhyy_ 的帖子") ||
    !calendarGallery.includes(calendarSource) ||
    !calendarGallery.includes("图片来源：Xiaobu_wakaka 的帖子") ||
    !calendarGallery.includes(calendarSourceB) ||
    (calendarGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 2 ||
    (calendarGallery.match(/class="brand-gallery-item/g) || []).length !== 16 ||
    (calendarGallery.match(/<strong>/g) || []).length !== 2) {
  throw new Error("11/17 活动图集卡片未正确聚合或来源标注有误");
}
console.log("Channel 3 11/17 event verified: two gallery cards (7 + 9 images) with source credit.");

const taipeiMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "lena-miu-taipei-fanmeeting-2026-10-23");
const taipeiSource = "https://x.com/beefclenamiu/status/2113556577747923383";
const taipeiSourceB = "https://x.com/renaissancef_/status/2114038083314389285";
const taipeiSourceC = "https://x.com/renaissancef_/status/2114048784397426748";
const taipeiSourceD = "https://x.com/renaissancef_/status/2114052562718699939";
const taipeiSourceE = "https://x.com/vivivivianx_x/status/2113940249886040205";
const taipeiBeef = taipeiMaterials.filter(item => item.sourceUrl === taipeiSource);
const taipeiRenaissance = taipeiMaterials.filter(item => item.sourceUrl === taipeiSourceB);
const taipeiRenaissanceB = taipeiMaterials.filter(item => item.sourceUrl === taipeiSourceC);
const taipeiRenaissanceC = taipeiMaterials.filter(item => item.sourceUrl === taipeiSourceD);
const taipeiVivi = taipeiMaterials.filter(item => item.sourceUrl === taipeiSourceE);
const taipeiBeefTags = ["LenaMiu2ndFMinTaipei"];
const taipeiRenaissanceTags = ["LenaMiu2ndFMinTaipei", "LenaMiu", "ลีน่าหมิว", "Miunatsha"];
const taipeiViviTags = ["LenaMiu2ndFMinTaipei", "LenaMiu", "ลีน่าหมิว", "MiuNatsha", "หมิวณัชชา"];
const invalidTaipei = taipeiMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![taipeiSource, taipeiSourceB, taipeiSourceC, taipeiSourceD, taipeiSourceE].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.orientation === "landscape" || item.titleZh !== "LENAMIU LOVE MEETS IN TAIPEI" ||
  item.titleEn !== "LENAMIU LOVE MEETS IN TAIPEI" || item.hideSource === true);
/* 五组话题按各自原帖保留：beefclenamiu 一个，RenaissanceF_ 三帖各四个（Miunatsha 大写），
   vivivivianx_x 五个（MiuNatsha 大写 + หมิวณัชชา）。标题出自各帖正文活动名行，统一沿用。 */
const taipeiTagsOk = taipeiBeef.every(item =>
  item.tags?.length === taipeiBeefTags.length && taipeiBeefTags.every(tag => item.tags.includes(tag))) &&
  [taipeiRenaissance, taipeiRenaissanceB, taipeiRenaissanceC].every(group =>
    group.every(item => item.tags?.length === taipeiRenaissanceTags.length &&
      taipeiRenaissanceTags.every(tag => item.tags.includes(tag)))) &&
  taipeiVivi.every(item =>
    item.tags?.length === taipeiViviTags.length && taipeiViviTags.every(tag => item.tags.includes(tag)));
if (taipeiMaterials.length !== 17 || taipeiBeef.length !== 4 || taipeiRenaissance.length !== 4 ||
    taipeiRenaissanceB.length !== 3 || taipeiRenaissanceC.length !== 2 || taipeiVivi.length !== 4 ||
    invalidTaipei.length || !taipeiTagsOk) {
  throw new Error("10/23 台北粉丝见面会物料数量、图片文件、来源标注、话题或标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/lena-miu-taipei-fanmeeting-2026-10-23";
handlers.hashchange();
const taipeiGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if ((taipeiGallery.match(/图片合集 · 4 张/g) || []).length !== 3 ||
    (taipeiGallery.match(/图片合集 · 3 张/g) || []).length !== 1 ||
    (taipeiGallery.match(/图片合集 · 2 张/g) || []).length !== 1 ||
    !taipeiGallery.includes("LENAMIU LOVE MEETS IN TAIPEI") ||
    !taipeiGallery.includes("图片来源：beefclenamiu 的帖子") ||
    !taipeiGallery.includes(taipeiSource) ||
    !taipeiGallery.includes("图片来源：RenaissanceF_ 的帖子") ||
    !taipeiGallery.includes(taipeiSourceB) ||
    !taipeiGallery.includes(taipeiSourceC) ||
    !taipeiGallery.includes(taipeiSourceD) ||
    !taipeiGallery.includes("图片来源：vivivivianx_x 的帖子") ||
    !taipeiGallery.includes(taipeiSourceE) ||
    !taipeiGallery.includes("brand-gallery--4") ||
    !taipeiGallery.includes("brand-gallery--3") ||
    !taipeiGallery.includes("brand-gallery--2") ||
    (taipeiGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 5 ||
    (taipeiGallery.match(/class="brand-gallery-item/g) || []).length !== 17 ||
    (taipeiGallery.match(/<strong>/g) || []).length !== 5 ||
    (taipeiGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("10/23 活动图集卡片未正确聚合或来源标注有误");
}
console.log("Taipei 10/23 event verified: five gallery cards (4 + 4 + 3 + 2 + 4 images), with source credits.");

const flexMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "flex-1045-2026-10-02");
const flexSource = "https://x.com/gummibrowni/status/2106012894500675681";
const flexSourceB = "https://x.com/_09jannn/status/2106004005088534653";
const flexGum = flexMaterials.filter(item => item.sourceUrl === flexSource);
const flex09 = flexMaterials.filter(item => item.sourceUrl === flexSourceB);
const flexTags = ["Flex1045xPLSLoveรักได้ไหม", "MiuNatsha", "หมิวณัชชา"];
const flex09Tags = ["Flex1045xPLSLoveรักได้ไหม", "miunatsha"];
const invalidFlex = flexMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![flexSource, flexSourceB].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 两组话题按各自原帖保留：gummibrowni 的 MiuNatsha + หมิวณัชชา 三话题，_09jannn 的 miunatsha 小写两话题。 */
const flexTagsOk = flexGum.every(item =>
  item.tags?.length === flexTags.length && flexTags.every(tag => item.tags.includes(tag))) &&
  flex09.every(item =>
    item.tags?.length === flex09Tags.length && flex09Tags.every(tag => item.tags.includes(tag)));
if (flexMaterials.length !== 4 || flexGum.length !== 2 || flex09.length !== 2 ||
    invalidFlex.length || !flexTagsOk) {
  throw new Error("10/2 Flex 104.5 FM 物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/flex-1045-2026-10-02";
handlers.hashchange();
const flexGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if ((flexGallery.match(/图片合集 · 2 张/g) || []).length !== 2 ||
    !flexGallery.includes("图片来源：gummibrowni 的帖子") ||
    !flexGallery.includes(flexSource) ||
    !flexGallery.includes("图片来源：_09jannn 的帖子") ||
    !flexGallery.includes(flexSourceB) ||
    (flexGallery.match(/brand-gallery--2/g) || []).length !== 2 ||
    flexGallery.includes("<strong>") ||
    (flexGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 2 ||
    (flexGallery.match(/class="brand-gallery-item/g) || []).length !== 4 ||
    (flexGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("10/2 Flex 104.5 FM 图集卡片未正确聚合或来源标注有误");
}
console.log("Flex 104.5 FM 10/2 event verified: two gallery cards (2 + 2 images), with source credits.");

const teeMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "fan-scene-tee-yod-2026-10-15");
const teeSource = "https://x.com/_09jannn/status/2110785543986696563";
const teeSourceB = "https://x.com/lamoon_lm/status/2110949093208186938";
const teeSourceC = "https://x.com/kauw_brotchen/status/2110966751156711553";
const teeSourceD = "https://x.com/jk03ln/status/2110776552447459398";
const tee09jannn = teeMaterials.filter(item => item.sourceUrl === teeSource);
const teeLamoon = teeMaterials.filter(item => item.sourceUrl === teeSourceB);
const teeKauw = teeMaterials.filter(item => item.sourceUrl === teeSourceC);
const teeJK03 = teeMaterials.filter(item => item.sourceUrl === teeSourceD);
const teeTags = ["ธี่หยดสมิงเขาขวางxลีน่าหมิว", "miunatsha"];
const teeLamoonTags = ["ธี่หยดสมิงเขาขวางxลีน่าหมิว", "MiuNatsha"];
const teeJK03Tags = ["ธี่หยดสมิงเขาขวางxลีน่าหมิว", "Miunatsha", "หมิวณัชชา"];
const invalidTee = teeMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![teeSource, teeSourceB, teeSourceC, teeSourceD].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 四组话题按各自原帖保留：_09jannn 的 miunatsha 小写、Lamoon_LM 与 Kauw_Brotchen 的 MiuNatsha 大写、
   JK03ln 的 Miunatsha 加泰文 หมิวณัชชา，大小写与数量都不互相改写。 */
const teeTagsOk = tee09jannn.every(item =>
  item.tags?.length === teeTags.length && teeTags.every(tag => item.tags.includes(tag))) &&
  teeLamoon.every(item =>
    item.tags?.length === teeLamoonTags.length && teeLamoonTags.every(tag => item.tags.includes(tag))) &&
  teeKauw.every(item =>
    item.tags?.length === teeLamoonTags.length && teeLamoonTags.every(tag => item.tags.includes(tag))) &&
  teeJK03.every(item =>
    item.tags?.length === teeJK03Tags.length && teeJK03Tags.every(tag => item.tags.includes(tag)));
if (teeMaterials.length !== 7 || tee09jannn.length !== 3 || teeLamoon.length !== 2 ||
    teeKauw.length !== 1 || teeJK03.length !== 1 || invalidTee.length || !teeTagsOk) {
  throw new Error("10/15 Fan Scene Tee Yod 物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/fan-scene-tee-yod-2026-10-15";
handlers.hashchange();
const teeGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!teeGallery.includes("图片合集 · 3 张") ||
    !teeGallery.includes("图片合集 · 2 张") ||
    (teeGallery.match(/单张图片/g) || []).length !== 2 ||
    !teeGallery.includes("图片来源：_09jannn 的帖子") ||
    !teeGallery.includes(teeSource) ||
    !teeGallery.includes("图片来源：Lamoon_LM 的帖子") ||
    !teeGallery.includes(teeSourceB) ||
    !teeGallery.includes("图片来源：Kauw_Brotchen 的帖子") ||
    !teeGallery.includes(teeSourceC) ||
    !teeGallery.includes("图片来源：JK03ln 的帖子") ||
    !teeGallery.includes(teeSourceD) ||
    !teeGallery.includes("brand-gallery--3") ||
    !teeGallery.includes("brand-gallery--2") ||
    !teeGallery.includes("brand-gallery--1") ||
    teeGallery.includes("<strong>") ||
    (teeGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 4 ||
    (teeGallery.match(/class="brand-gallery-item/g) || []).length !== 7 ||
    (teeGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("10/15 Fan Scene Tee Yod 图集卡片未正确聚合或来源标注有误");
}
console.log("Fan Scene Tee Yod 10/15 event verified: four gallery cards (3 + 2 + 1 + 1 images), with source credits.");

const caltexMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "keb-dao-caltex-2026-10-19");
const caltexSource = "https://x.com/lenamiu_ch3/status/2112212176299823289";
const caltexSourceB = "https://x.com/eastern0122/status/2112145462262390808";
const caltexSourceC = "https://x.com/eastern0122/status/2112151420569030779";
const caltexSourceD = "https://x.com/lenamiu_ch3/status/2112164672178917480";
const invalidCaltex = caltexMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![caltexSource, caltexSourceB, caltexSourceC, caltexSourceD].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源"));
if (caltexMaterials.length !== 12 || invalidCaltex.length) {
  throw new Error("10/19 CALTEX 物料数量、图片文件或来源标注有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/keb-dao-caltex-2026-10-19";
handlers.hashchange();
const caltexGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!caltexGallery.includes("MIU NATSHA X CALTEX") ||
    !caltexGallery.includes("图片来源：LenaMiu_CH3 的帖子") ||
    !caltexGallery.includes(caltexSource) ||
    !caltexGallery.includes("图片来源：eastern0122 的帖子") ||
    !caltexGallery.includes(caltexSourceB) ||
    !caltexGallery.includes(caltexSourceC) ||
    !caltexGallery.includes(caltexSourceD) ||
    (caltexGallery.match(/图片合集 · 4 张/g) || []).length !== 2 ||
    (caltexGallery.match(/图片合集 · 3 张/g) || []).length !== 1 ||
    !caltexGallery.includes("单张图片") ||
    !caltexGallery.includes('class="brand-gallery brand-gallery--1"') ||
    (caltexGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 4 ||
    (caltexGallery.match(/class="brand-gallery-item/g) || []).length !== 12 ||
    (caltexGallery.match(/<strong>/g) || []).length !== 4) {
  throw new Error("10/19 活动图集卡片未正确聚合或来源标注有误");
}
console.log("CALTEX 10/19 event verified: four gallery cards (4 + 4 + 3 + 1 images) with source credit.");

const onitsukaMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "onitsuka-tiger-popup-2026-10-15");
const onitsukaSource = "https://x.com/_09jannn/status/2110624649893859707";
const onitsukaSourceB = "https://x.com/gaschill/status/2110642170445349352";
const onitsukaSourceC = "https://x.com/goldenhour_m7/status/2110620160067530841";
const onitsukaSourceD = "https://x.com/_09jannn/status/2110651371104112642";
const invalidOnitsuka = onitsukaMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![onitsukaSource, onitsukaSourceB, onitsukaSourceC, onitsukaSourceD].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
const onitsukaLandscape = onitsukaMaterials.filter(item => item.orientation === "landscape");
if (onitsukaMaterials.length !== 9 || invalidOnitsuka.length ||
    onitsukaLandscape.length !== 1 || onitsukaLandscape[0].sourceUrl !== onitsukaSourceC) {
  throw new Error("10/15 Onitsuka Tiger 物料数量、图片文件、来源标注、横图或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/onitsuka-tiger-popup-2026-10-15";
handlers.hashchange();
const onitsukaGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if ((onitsukaGallery.match(/图片合集 · 3 张/g) || []).length !== 1 ||
    (onitsukaGallery.match(/图片合集 · 2 张/g) || []).length !== 3 ||
    !onitsukaGallery.includes("图片来源：_09jannn 的帖子") ||
    !onitsukaGallery.includes(onitsukaSource) ||
    !onitsukaGallery.includes(onitsukaSourceD) ||
    !onitsukaGallery.includes("图片来源：GasChill 的帖子") ||
    !onitsukaGallery.includes(onitsukaSourceB) ||
    !onitsukaGallery.includes("图片来源：GoldenHour_M7 的帖子") ||
    !onitsukaGallery.includes(onitsukaSourceC) ||
    onitsukaGallery.includes("<strong>") ||
    (onitsukaGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 4 ||
    (onitsukaGallery.match(/class="brand-gallery-item/g) || []).length !== 9 ||
    (onitsukaGallery.match(/is-landscape/g) || []).length !== 1) {
  throw new Error("10/15 活动图集卡片未正确聚合或来源标注有误");
}
console.log("Onitsuka Tiger 10/15 event verified: four gallery cards (3 + 2 + 2 + 2 images), one landscape, no titles, with source credits.");

const chanelMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "chanel-paris-fashion-week-2026-10-05");
const chanelSource = "https://x.com/kimtaengooss/status/2107264622579573044";
const chanelSourceB = "https://x.com/tabbiebie/status/2106758086337966483";
const chanelHidden = chanelMaterials.filter(item => item.sourceUrl === chanelSource);
const chanelCredited = chanelMaterials.filter(item => item.sourceUrl === chanelSourceB);
const invalidChanel = chanelMaterials.filter(item => {
  if (!item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
      ![chanelSource, chanelSourceB].includes(item.sourceUrl) ||
      item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn) return true;
  return item.sourceUrl === chanelSource
    ? (item.hideSource !== true || item.linkZh || item.linkEn)
    : (!item.linkZh?.includes("图片来源") || !item.linkEn || item.hideSource === true);
});
if (chanelMaterials.length !== 6 || chanelHidden.length !== 3 || chanelCredited.length !== 3 || invalidChanel.length) {
  throw new Error("10/5 CHANEL 物料数量、图片文件、无标题或来源标注设置有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/chanel-paris-fashion-week-2026-10-05";
handlers.hashchange();
const chanelGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if ((chanelGallery.match(/图片合集 · 3 张/g) || []).length !== 2 ||
    chanelGallery.includes("查看图片来源") ||
    chanelGallery.includes("图片来源：KimTaengooss") ||
    !chanelGallery.includes("图片来源：tabbiebie 的帖子") ||
    !chanelGallery.includes(chanelSourceB) ||
    chanelGallery.includes(chanelSource) ||
    chanelGallery.includes("<strong>") ||
    (chanelGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 2 ||
    (chanelGallery.match(/class="brand-gallery-item/g) || []).length !== 6) {
  throw new Error("10/5 活动图集卡片未按「第一组不标注、第二组标注来源」渲染");
}
console.log("CHANEL 10/5 event verified: two gallery cards (3 + 3 images), first without source, second with source credit.");

const amrMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "amr-de-saison-2026-09-30");
const amrSource = "https://x.com/goldenhour_m7/status/2104900364340478025";
const amrSourceB = "https://x.com/vivivivianx_x/status/2104912940969377928";
const amrLandscape = amrMaterials.filter(item => item.sourceUrl === amrSource);
const amrPortrait = amrMaterials.filter(item => item.sourceUrl === amrSourceB);
const invalidAmr = amrMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![amrSource, amrSourceB].includes(item.sourceUrl) ||
  !item.linkZh?.includes("图片来源") || !item.linkEn || item.hideSource === true ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn ||
  (item.sourceUrl === amrSource ? item.orientation !== "landscape" : item.orientation === "landscape"));
if (amrMaterials.length !== 8 || amrLandscape.length !== 4 || amrPortrait.length !== 4 || invalidAmr.length) {
  throw new Error("9/30 ÁMR DE SAÍSON 物料数量、图片文件、横图、来源标注或无标题有误");
}
if (amrLandscape.some(item => item.tags?.[0] !== "AMRDeSaisonXMiu") ||
    amrPortrait.some(item => item.tags?.[0] !== "AMRDeSaisonxMiu")) {
  throw new Error("9/30 两个来源的话题标签大小写应各自保留原帖写法");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/amr-de-saison-2026-09-30";
handlers.hashchange();
const amrGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if ((amrGallery.match(/图片合集 · 4 张/g) || []).length !== 2 ||
    !amrGallery.includes("图片来源：GoldenHour_M7 的帖子") ||
    !amrGallery.includes(amrSource) ||
    !amrGallery.includes("图片来源：vivivivianx_x 的帖子") ||
    !amrGallery.includes(amrSourceB) ||
    amrGallery.includes("<strong>") ||
    (amrGallery.match(/brand-gallery--4/g) || []).length !== 2 ||
    (amrGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 2 ||
    (amrGallery.match(/class="brand-gallery-item/g) || []).length !== 8 ||
    (amrGallery.match(/is-landscape/g) || []).length !== 4) {
  throw new Error("9/30 活动图集卡片未正确聚合或来源标注有误");
}
console.log("ÁMR DE SAÍSON 9/30 event verified: two gallery cards (4 landscape + 4 portrait images), with source credits.");

const cbaMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "central-beauty-awards-2026-08-27");
const cbaSource = "https://x.com/lenamiu_ch3/status/2092997643647770738";
const cbaSourceB = "https://x.com/lenamiu_ch3/status/2092945811940487315";
const cbaSourceC = "https://x.com/lenamiu_ch3/status/2092979790513090861";
const cbaSourceD = "https://x.com/gaschill/status/2092932508585472049";
const cbaPair = cbaMaterials.filter(item => item.sourceUrl === cbaSource);
const cbaSingles = cbaMaterials.filter(item => [cbaSourceB, cbaSourceC, cbaSourceD].includes(item.sourceUrl));
const invalidCba = cbaMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![cbaSource, cbaSourceB, cbaSourceC, cbaSourceD].includes(item.sourceUrl) ||
  !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
if (cbaMaterials.length !== 5 || cbaPair.length !== 2 || cbaSingles.length !== 3 || invalidCba.length) {
  throw new Error("8/27 CENTRAL BEAUTY AWARDS 物料数量、图片文件、来源标注或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/central-beauty-awards-2026-08-27";
handlers.hashchange();
const cbaGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!cbaGallery.includes("图片合集 · 2 张") ||
    (cbaGallery.match(/单张图片/g) || []).length !== 3 ||
    !cbaGallery.includes(cbaSource) ||
    !cbaGallery.includes(cbaSourceB) ||
    !cbaGallery.includes(cbaSourceC) ||
    !cbaGallery.includes(cbaSourceD) ||
    (cbaGallery.match(/图片来源：LenaMiu_CH3 的帖子/g) || []).length !== 3 ||
    (cbaGallery.match(/图片来源：GasChill 的帖子/g) || []).length !== 1 ||
    (cbaGallery.match(/brand-gallery--1/g) || []).length !== 3 ||
    cbaGallery.includes("<strong>") ||
    (cbaGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 4 ||
    (cbaGallery.match(/class="brand-gallery-item/g) || []).length !== 5 ||
    (cbaGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("8/27 活动图集卡片未正确聚合或来源标注有误");
}
console.log("CENTRAL BEAUTY AWARDS 8/27 event verified: four gallery cards (2 + 1 + 1 + 1 images), with source credits.");

const abkMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "aurabangkok-2026-07-18");
const abkSource = "https://x.com/nikkojump/status/2078463057702097343";
const abkSourceB = "https://x.com/nikkojump/status/2078677854955716826";
const abkSourceC = "https://x.com/_09jannn/status/2078472747085345121";
const abkSourceD = "https://x.com/_09jannn/status/2078397029261451296";
const abkSourceE = "https://x.com/_09jannn/status/2078700518676009183";
const abkPair = abkMaterials.filter(item => item.sourceUrl === abkSource);
const abkTrio = abkMaterials.filter(item => item.sourceUrl === abkSourceB);
const abkJann = abkMaterials.filter(item => item.sourceUrl === abkSourceC);
const abkJannB = abkMaterials.filter(item => item.sourceUrl === abkSourceD);
const abkJannC = abkMaterials.filter(item => item.sourceUrl === abkSourceE);
const abkTags = ["AuraBangkokClinicxLenaMiu", "MiuNatsha", "หมิวณัชชา"];
const abkJannTags = ["AuraBangkokClinicxLenaMiu", "miunatsha"];
const abkJannCTags = ["AuraBangkokClinicxLenaMiu"];
const invalidAbk = abkMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![abkSource, abkSourceB, abkSourceC, abkSourceD, abkSourceE].includes(item.sourceUrl) ||
  !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 五组话题按各自原帖分别校验：两条 nikkojump 帖各 3 个（泰文 ณ）；两条 _09jannn 帖各 2 个且 miunatsha 全小写；Sunshine 单图帖只有 1 个话题。 */
const abkTagsOk = abkPair.every(item =>
  item.tags?.length === abkTags.length && abkTags.every(tag => item.tags.includes(tag))) &&
  abkTrio.every(item =>
    item.tags?.length === abkTags.length && abkTags.every(tag => item.tags.includes(tag))) &&
  abkJann.every(item =>
    item.tags?.length === abkJannTags.length && abkJannTags.every(tag => item.tags.includes(tag))) &&
  abkJannB.every(item =>
    item.tags?.length === abkJannTags.length && abkJannTags.every(tag => item.tags.includes(tag))) &&
  abkJannC.every(item =>
    item.tags?.length === abkJannCTags.length && abkJannCTags.every(tag => item.tags.includes(tag)));
if (abkMaterials.length !== 10 || abkPair.length !== 2 || abkTrio.length !== 3 ||
    abkJann.length !== 2 || abkJannB.length !== 2 || abkJannC.length !== 1 ||
    invalidAbk.length || !abkTagsOk) {
  throw new Error("7/18 AuraBangkok 活动物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/aurabangkok-2026-07-18";
handlers.hashchange();
const abkGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!abkGallery.includes("图片合集 · 2 张") ||
    !abkGallery.includes("图片合集 · 3 张") ||
    !abkGallery.includes("单张图片") ||
    !abkGallery.includes("图片来源：nikkojump 的帖子") ||
    !abkGallery.includes(abkSource) ||
    !abkGallery.includes(abkSourceB) ||
    !abkGallery.includes("图片来源：_09jannn 的帖子") ||
    !abkGallery.includes(abkSourceC) ||
    !abkGallery.includes(abkSourceD) ||
    !abkGallery.includes(abkSourceE) ||
    !abkGallery.includes("brand-gallery--2") ||
    !abkGallery.includes("brand-gallery--3") ||
    !abkGallery.includes("brand-gallery--1") ||
    abkGallery.includes("<strong>") ||
    (abkGallery.match(/图片合集 · 2 张/g) || []).length !== 3 ||
    (abkGallery.match(/单张图片/g) || []).length !== 1 ||
    (abkGallery.match(/图片来源：_09jannn 的帖子/g) || []).length !== 3 ||
    (abkGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 5 ||
    (abkGallery.match(/class="brand-gallery-item/g) || []).length !== 10 ||
    (abkGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("7/18 AuraBangkok 活动图集卡片未正确聚合或来源标注有误");
}
console.log("AuraBangkok 7/18 event verified: five gallery cards (2 + 3 + 2 + 2 + 1 images), with source credits.");

const gcMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "girls-cup-2026-08-01");
const gcSource = "https://x.com/eastern0122/status/2083518455589060971";
const gcSourceB = "https://x.com/gaschill/status/2083746979302297855";
const gcSourceC = "https://x.com/_09jannn/status/2083487854676918605";
const gcSourceD = "https://x.com/1125percent_/status/2084293116572651926";
const gcSourceE = "https://x.com/gaschill/status/2083499759541924000";
const gcEastern = gcMaterials.filter(item => item.sourceUrl === gcSource);
const gcGas = gcMaterials.filter(item => item.sourceUrl === gcSourceB);
const gcJann = gcMaterials.filter(item => item.sourceUrl === gcSourceC);
const gcP1125 = gcMaterials.filter(item => item.sourceUrl === gcSourceD);
const gcGasB = gcMaterials.filter(item => item.sourceUrl === gcSourceE);
const gcEasternTags = ["CH3GirlsCup2026", "miunatsha", "lemamiu"];
const gcGasTags = ["CH3GirlsCup2026", "MiuNatsha", "หมิวณัชชา"];
const gcJannTags = ["CH3GirlsCup2026", "miunatsha"];
const gcP1125Tags = ["CH3GirlsCup2026", "LenaMiu", "ลีน่าหมิว", "MiuNatsha"];
const gcGasBTags = ["CH3GirlsCup2026", "MiuNatsha", "Lenamiu"];
const gcLandscape = gcMaterials.filter(item => item.orientation === "landscape");
const invalidGc = gcMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![gcSource, gcSourceB, gcSourceC, gcSourceD, gcSourceE].includes(item.sourceUrl) ||
  !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.type !== "image" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 五组话题按各自原帖保留：eastern0122 帖 miunatsha / lemamiu 全小写；GasChill 第一帖 MiuNatsha 与泰文 หมิวณัชชา；
   _09jannn 帖只有两个话题且 miunatsha 小写；1125percent_ 帖四个话题含 LenaMiu 与泰文 ลีน่าหมิว；
   GasChill 第二帖三个话题且 Lenamiu 仅首字母大写，五组互不改写。
   eastern0122 第 4 张与 _09jannn 第 1 张为横图，均在卡片中跨两列。 */
const gcTagsOk = gcEastern.every(item =>
  item.tags?.length === gcEasternTags.length && gcEasternTags.every(tag => item.tags.includes(tag))) &&
  gcGas.every(item =>
    item.tags?.length === gcGasTags.length && gcGasTags.every(tag => item.tags.includes(tag))) &&
  gcJann.every(item =>
    item.tags?.length === gcJannTags.length && gcJannTags.every(tag => item.tags.includes(tag))) &&
  gcP1125.every(item =>
    item.tags?.length === gcP1125Tags.length && gcP1125Tags.every(tag => item.tags.includes(tag))) &&
  gcGasB.every(item =>
    item.tags?.length === gcGasBTags.length && gcGasBTags.every(tag => item.tags.includes(tag)));
if (gcMaterials.length !== 15 || gcEastern.length !== 4 || gcGas.length !== 3 ||
    gcJann.length !== 3 || gcP1125.length !== 2 || gcGasB.length !== 3 ||
    gcLandscape.length !== 2 || invalidGc.length || !gcTagsOk) {
  throw new Error("8/1 Girls Cup 活动物料数量、图片文件、来源标注、话题、横图或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/girls-cup-2026-08-01";
handlers.hashchange();
const gcGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!gcGallery.includes("图片合集 · 4 张") ||
    (gcGallery.match(/图片合集 · 3 张/g) || []).length !== 3 ||
    !gcGallery.includes("图片合集 · 2 张") ||
    !gcGallery.includes("图片来源：eastern0122 的帖子") ||
    !gcGallery.includes(gcSource) ||
    (gcGallery.match(/图片来源：GasChill 的帖子/g) || []).length !== 2 ||
    !gcGallery.includes(gcSourceB) ||
    !gcGallery.includes(gcSourceE) ||
    !gcGallery.includes("图片来源：_09jannn 的帖子") ||
    !gcGallery.includes(gcSourceC) ||
    !gcGallery.includes("图片来源：1125percent_ 的帖子") ||
    !gcGallery.includes(gcSourceD) ||
    !gcGallery.includes("brand-gallery--4") ||
    !gcGallery.includes("brand-gallery--3") ||
    !gcGallery.includes("brand-gallery--2") ||
    !gcGallery.includes('class="brand-gallery-item is-landscape"') ||
    gcGallery.includes("<strong>") ||
    (gcGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 5 ||
    (gcGallery.match(/class="brand-gallery-item/g) || []).length !== 15 ||
    (gcGallery.match(/is-landscape/g) || []).length !== 2) {
  throw new Error("8/1 Girls Cup 活动图集卡片未正确聚合、横图或来源标注有误");
}
console.log("Girls Cup 8/1 event verified: five gallery cards (4 + 3 + 3 + 2 + 3 images, two landscape), with source credits.");

const vslMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "vaseline-pro-derma-2026-08-07");
const vslSource = "https://x.com/lenamiu_ch3/status/2085757539967479933";
const vslSourceB = "https://x.com/saowhyy_/status/2085708181582524744";
const vslSourceC = "https://x.com/saowhyy_/status/2085705328793096380";
const vslSourceD = "https://x.com/eastern0122/status/2085708460172398802";
const vslOfficial = vslMaterials.filter(item => item.sourceUrl === vslSource);
const vslFan = vslMaterials.filter(item => item.sourceUrl === vslSourceB);
const vslFanB = vslMaterials.filter(item => item.sourceUrl === vslSourceC);
const vslEastern = vslMaterials.filter(item => item.sourceUrl === vslSourceD);
const vslFanBTags = ["VaselineGlycoxomeXMiu", "MiuNatsha", "หมิวณัชชา"];
const vslEasternTags = ["VaselineGlycoxomeXMiu", "MiuNatsha", "หมิวณัชชา"];
const invalidVsl = vslMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![vslSource, vslSourceB, vslSourceC, vslSourceD].includes(item.sourceUrl) ||
  !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 新增两组按原帖保留 3 个话题（泰文为 ณ）：SaoWhyy_ 第二帖与 eastern0122 帖分别校验；
   既有两组的 tags 为早期录入（泰文为 น），本次不改动、不在此校验。 */
const vslFanBTagsOk = vslFanB.every(item =>
  item.tags?.length === vslFanBTags.length && vslFanBTags.every(tag => item.tags.includes(tag)));
const vslEasternTagsOk = vslEastern.every(item =>
  item.tags?.length === vslEasternTags.length && vslEasternTags.every(tag => item.tags.includes(tag)));
if (vslMaterials.length !== 10 || vslOfficial.length !== 2 || vslFan.length !== 2 ||
    vslFanB.length !== 2 || vslEastern.length !== 4 ||
    invalidVsl.length || !vslFanBTagsOk || !vslEasternTagsOk) {
  throw new Error("8/7 Vaseline Pro Derma 物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/vaseline-pro-derma-2026-08-07";
handlers.hashchange();
const vslGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if ((vslGallery.match(/图片合集 · 2 张/g) || []).length !== 3 ||
    (vslGallery.match(/图片合集 · 4 张/g) || []).length !== 1 ||
    !vslGallery.includes("图片来源：LenaMiu_CH3 的帖子") ||
    !vslGallery.includes(vslSource) ||
    !vslGallery.includes("图片来源：SaoWhyy_ 的帖子") ||
    !vslGallery.includes(vslSourceB) ||
    !vslGallery.includes(vslSourceC) ||
    !vslGallery.includes("图片来源：eastern0122 的帖子") ||
    !vslGallery.includes(vslSourceD) ||
    !vslGallery.includes("brand-gallery--4") ||
    vslGallery.includes("<strong>") ||
    (vslGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 4 ||
    (vslGallery.match(/class="brand-gallery-item/g) || []).length !== 10 ||
    (vslGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("8/7 活动图集卡片未正确聚合或来源标注有误");
}
console.log("Vaseline Pro Derma 8/7 event verified: four gallery cards (2 + 2 + 2 + 4 images), with source credits.");

const wbgMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "weibo-gala-2026-08-08");
const wbgSource = "https://x.com/gaschill/status/2086044328770859063";
const wbgSourceB = "https://x.com/lenamiu_ch3/status/2086042356260941986";
const wbgSourceC = "https://x.com/lenamiu_ch3/status/2086066830150701472";
const wbgSourceD = "https://x.com/gaschill/status/2086071960518488223";
const wbgSourceE = "https://x.com/september_2xxx/status/2086030763808661559";
const wbgGas = wbgMaterials.filter(item => item.sourceUrl === wbgSource);
const wbgCh3 = wbgMaterials.filter(item => item.sourceUrl === wbgSourceB);
const wbgCh3B = wbgMaterials.filter(item => item.sourceUrl === wbgSourceC);
const wbgGasB = wbgMaterials.filter(item => item.sourceUrl === wbgSourceD);
const wbgSept = wbgMaterials.filter(item => item.sourceUrl === wbgSourceE);
const wbgGasTags = ["WeiboGala2026xMiuNatsha"];
const wbgCh3Tags = ["WeiboGala2026xMiuNatsha", "MiuNatsha", "หมิวณัชชา"];
const wbgGasBTags = ["WeiboGala2026xMiuNatsha", "MiuNatsha", "หมิวณัชชา"];
const wbgSeptTags = ["WeiboGala2026xMiuNatsha", "MiuNatsha", "หมิวณัชชา"];
const invalidWbg = wbgMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![wbgSource, wbgSourceB, wbgSourceC, wbgSourceD, wbgSourceE].includes(item.sourceUrl) ||
  !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 五组话题按各自原帖保留：GasChill 第一帖只有 1 个话题；两条 LenaMiu_CH3 帖、GasChill 第二帖与 September_2xxx 帖各 3 个（含 MiuNatsha 与泰文），按原帖分别校验不改写。 */
const wbgTagsOk = wbgGas.every(item =>
  item.tags?.length === wbgGasTags.length && wbgGasTags.every(tag => item.tags.includes(tag))) &&
  wbgCh3.every(item =>
    item.tags?.length === wbgCh3Tags.length && wbgCh3Tags.every(tag => item.tags.includes(tag))) &&
  wbgCh3B.every(item =>
    item.tags?.length === wbgCh3Tags.length && wbgCh3Tags.every(tag => item.tags.includes(tag))) &&
  wbgGasB.every(item =>
    item.tags?.length === wbgGasBTags.length && wbgGasBTags.every(tag => item.tags.includes(tag))) &&
  wbgSept.every(item =>
    item.tags?.length === wbgSeptTags.length && wbgSeptTags.every(tag => item.tags.includes(tag)));
if (wbgMaterials.length !== 8 || wbgGas.length !== 2 || wbgCh3.length !== 2 ||
    wbgCh3B.length !== 1 || wbgGasB.length !== 2 || wbgSept.length !== 1 ||
    invalidWbg.length || !wbgTagsOk) {
  throw new Error("8/8 Weibo Gala 活动物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/weibo-gala-2026-08-08";
handlers.hashchange();
const wbgGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!wbgGallery.includes("图片合集 · 2 张") ||
    !wbgGallery.includes("单张图片") ||
    !wbgGallery.includes("图片来源：GasChill 的帖子") ||
    !wbgGallery.includes(wbgSource) ||
    !wbgGallery.includes(wbgSourceD) ||
    !wbgGallery.includes("图片来源：LenaMiu_CH3 的帖子") ||
    !wbgGallery.includes(wbgSourceB) ||
    !wbgGallery.includes(wbgSourceC) ||
    !wbgGallery.includes("图片来源：September_2xxx 的帖子") ||
    !wbgGallery.includes(wbgSourceE) ||
    !wbgGallery.includes("brand-gallery--2") ||
    !wbgGallery.includes("brand-gallery--1") ||
    wbgGallery.includes("<strong>") ||
    (wbgGallery.match(/图片合集 · 2 张/g) || []).length !== 3 ||
    (wbgGallery.match(/单张图片/g) || []).length !== 2 ||
    (wbgGallery.match(/brand-gallery--2/g) || []).length !== 3 ||
    (wbgGallery.match(/brand-gallery--1/g) || []).length !== 2 ||
    (wbgGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 5 ||
    (wbgGallery.match(/class="brand-gallery-item/g) || []).length !== 8 ||
    (wbgGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("8/8 Weibo Gala 活动图集卡片未正确聚合或来源标注有误");
}
console.log("Weibo Gala 8/8 event verified: five gallery cards (2 + 2 + 1 + 2 + 1 images), with source credits.");

const lgcMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "legacy-2026-08-13");
const lgcSource = "https://x.com/september_2xxx/status/2087853665700987062";
const lgcSourceB = "https://x.com/maltmacchiato/status/2088146050595090867";
const lgcSourceC = "https://x.com/_09jannn/status/2087893407939342384";
const lgcSourceD = "https://x.com/gaschill/status/2087867253429866751";
const lgcSept = lgcMaterials.filter(item => item.sourceUrl === lgcSource);
const lgcMalt = lgcMaterials.filter(item => item.sourceUrl === lgcSourceB);
const lgcJann = lgcMaterials.filter(item => item.sourceUrl === lgcSourceC);
const lgcGas = lgcMaterials.filter(item => item.sourceUrl === lgcSourceD);
const lgcSeptTags = ["LegacyFashionXLenaMiu", "LenaMiu", "ลีน่าหมิว"];
const lgcMaltTags = ["LegacyFashionXLenaMiu", "miunatsha"];
const lgcJannTags = ["LegacyFashionXLenaMiu", "miunatsha"];
const lgcGasTags = ["LegacyFashionXLenaMiu", "MiuNatsha"];
const invalidLgc = lgcMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![lgcSource, lgcSourceB, lgcSourceC, lgcSourceD].includes(item.sourceUrl) ||
  !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 四组话题按各自原帖保留：september_2xxx 含 LenaMiu 与泰文；maltmacchiato 与 _09jannn 各两个话题且 miunatsha 小写；GasChill 两个话题且 MiuNatsha 大写。 */
const lgcTagsOk = lgcSept.every(item =>
  item.tags?.length === lgcSeptTags.length && lgcSeptTags.every(tag => item.tags.includes(tag))) &&
  lgcMalt.every(item =>
    item.tags?.length === lgcMaltTags.length && lgcMaltTags.every(tag => item.tags.includes(tag))) &&
  lgcJann.every(item =>
    item.tags?.length === lgcJannTags.length && lgcJannTags.every(tag => item.tags.includes(tag))) &&
  lgcGas.every(item =>
    item.tags?.length === lgcGasTags.length && lgcGasTags.every(tag => item.tags.includes(tag)));
if (lgcMaterials.length !== 9 || lgcSept.length !== 1 || lgcMalt.length !== 4 ||
    lgcJann.length !== 2 || lgcGas.length !== 2 ||
    invalidLgc.length || !lgcTagsOk) {
  throw new Error("8/13 LEGACY 活动物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/legacy-2026-08-13";
handlers.hashchange();
const lgcGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!lgcGallery.includes("单张图片") ||
    !lgcGallery.includes("图片合集 · 4 张") ||
    (lgcGallery.match(/图片合集 · 2 张/g) || []).length !== 2 ||
    !lgcGallery.includes("图片来源：September_2xxx 的帖子") ||
    !lgcGallery.includes(lgcSource) ||
    !lgcGallery.includes("图片来源：maltmacchiato 的帖子") ||
    !lgcGallery.includes(lgcSourceB) ||
    !lgcGallery.includes("图片来源：_09jannn 的帖子") ||
    !lgcGallery.includes(lgcSourceC) ||
    !lgcGallery.includes("图片来源：GasChill 的帖子") ||
    !lgcGallery.includes(lgcSourceD) ||
    !lgcGallery.includes("brand-gallery--1") ||
    !lgcGallery.includes("brand-gallery--4") ||
    (lgcGallery.match(/brand-gallery--2/g) || []).length !== 2 ||
    lgcGallery.includes("<strong>") ||
    (lgcGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 4 ||
    (lgcGallery.match(/class="brand-gallery-item/g) || []).length !== 9 ||
    (lgcGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("8/13 LEGACY 活动图集卡片未正确聚合或来源标注有误");
}
console.log("LEGACY 8/13 event verified: four gallery cards (1 + 4 + 2 + 2 images), with source credits.");

const hsMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "head-shoulders-plus-2026-09-14");
const hsSource = "https://x.com/maltmacchiato/status/2099479240685339003";
const hsSourceB = "https://x.com/_09jannn/status/2099546755784393193";
const hsSourceC = "https://x.com/1125percent_/status/2100163692168106315";
const hsSourceD = "https://x.com/1125percent_/status/2099465728873406932";
const hsMalt = hsMaterials.filter(item => item.sourceUrl === hsSource);
const hs09 = hsMaterials.filter(item => item.sourceUrl === hsSourceB);
const hs1125 = hsMaterials.filter(item => item.sourceUrl === hsSourceC);
const hs1125B = hsMaterials.filter(item => item.sourceUrl === hsSourceD);
const hsTags = ["HeadandShouldersPlusxLenaMiu", "miunatsha"];
const hs1125Tags = ["HeadandShouldersPlusxLenaMiu", "LenaMiu", "ลีน่าหมิว", "MiuNatsha"];
const invalidHs = hsMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![hsSource, hsSourceB, hsSourceC, hsSourceD].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 四组话题按各自原帖保留：maltmacchiato 与 _09jannn 都是 2 个且 miunatsha 小写，
   两条 1125percent_ 帖子都是 4 个且 MiuNatsha 大写、另有泰文，不互相改写。 */
const hsTagsOk = hsMalt.every(item =>
  item.tags?.length === hsTags.length && hsTags.every(tag => item.tags.includes(tag))) &&
  hs09.every(item =>
    item.tags?.length === hsTags.length && hsTags.every(tag => item.tags.includes(tag))) &&
  hs1125.every(item =>
    item.tags?.length === hs1125Tags.length && hs1125Tags.every(tag => item.tags.includes(tag))) &&
  hs1125B.every(item =>
    item.tags?.length === hs1125Tags.length && hs1125Tags.every(tag => item.tags.includes(tag)));
if (hsMaterials.length !== 8 || hsMalt.length !== 1 || hs09.length !== 3 || hs1125.length !== 2 || hs1125B.length !== 2 ||
    invalidHs.length || !hsTagsOk) {
  throw new Error("9/14 Head & Shoulders Plus 物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/head-shoulders-plus-2026-09-14";
handlers.hashchange();
const hsGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!hsGallery.includes("单张图片") ||
    !hsGallery.includes("图片合集 · 3 张") ||
    !hsGallery.includes("图片合集 · 2 张") ||
    !hsGallery.includes("图片来源：maltmacchiato 的帖子") ||
    !hsGallery.includes(hsSource) ||
    !hsGallery.includes("图片来源：_09jannn 的帖子") ||
    !hsGallery.includes(hsSourceB) ||
    !hsGallery.includes("图片来源：1125percent_ 的帖子") ||
    !hsGallery.includes(hsSourceC) ||
    !hsGallery.includes(hsSourceD) ||
    !hsGallery.includes("brand-gallery--1") ||
    !hsGallery.includes("brand-gallery--3") ||
    (hsGallery.match(/brand-gallery--2/g) || []).length !== 2 ||
    hsGallery.includes("<strong>") ||
    (hsGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 4 ||
    (hsGallery.match(/class="brand-gallery-item/g) || []).length !== 8 ||
    (hsGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("9/14 Head & Shoulders Plus 图集卡片未正确聚合或来源标注有误");
}
console.log("Head & Shoulders Plus 9/14 event verified: four gallery cards (1 + 3 + 2 + 2 images), with source credits.");

const premiereMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "pls-love-premiere-2026-09-11");
const premiereSource = "https://x.com/the_inside_ent/status/2098360619326222340";
const premiereSourceB = "https://x.com/_09jannn/status/2098557201707409685";
const premiereInside = premiereMaterials.filter(item => item.sourceUrl === premiereSource);
const premiere09 = premiereMaterials.filter(item => item.sourceUrl === premiereSourceB);
const premiereTags = ["PlsLoveรักได้ไหมEP1", "LenaMiu"];
const premiere09Tags = ["PlsLoveรักได้ไหมEP1", "miunatsha"];
const invalidPremiere = premiereMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![premiereSource, premiereSourceB].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 两组话题按各自原帖保留：The_Inside_Ent 用 LenaMiu，_09jannn 用 miunatsha 小写，不互相改写。 */
const premiereTagsOk = premiereInside.every(item =>
  item.tags?.length === premiereTags.length && premiereTags.every(tag => item.tags.includes(tag))) &&
  premiere09.every(item =>
    item.tags?.length === premiere09Tags.length && premiere09Tags.every(tag => item.tags.includes(tag)));
if (premiereMaterials.length !== 3 || premiereInside.length !== 1 || premiere09.length !== 2 ||
    invalidPremiere.length || !premiereTagsOk) {
  throw new Error("9/11 PLS Love 首映之夜物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/pls-love-premiere-2026-09-11";
handlers.hashchange();
const premiereGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!premiereGallery.includes("单张图片") ||
    !premiereGallery.includes("图片合集 · 2 张") ||
    !premiereGallery.includes("图片来源：The_Inside_Ent 的帖子") ||
    !premiereGallery.includes(premiereSource) ||
    !premiereGallery.includes("图片来源：_09jannn 的帖子") ||
    !premiereGallery.includes(premiereSourceB) ||
    !premiereGallery.includes("brand-gallery--1") ||
    !premiereGallery.includes("brand-gallery--2") ||
    premiereGallery.includes("<strong>") ||
    (premiereGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 2 ||
    (premiereGallery.match(/class="brand-gallery-item/g) || []).length !== 3 ||
    (premiereGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("9/11 PLS Love 首映之夜图集卡片未正确聚合或来源标注有误");
}
console.log("PLS Love Premiere 9/11 event verified: two gallery cards (1 + 2 images), with source credits.");

const dreamyMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "dreamy-loy-krathong-2026-11-23");
const dreamySource = "https://x.com/gany_lee/status/2124866920826786203";
const dreamySourceB = "https://x.com/_09jannn/status/2124877133445271703";
const dreamySourceC = "https://x.com/_09jannn/status/2124844796418383899";
const dreamySourceD = "https://x.com/1125percent_/status/2124871611446890839";
const dreamyPairA = dreamyMaterials.filter(item => item.sourceUrl === dreamySource);
const dreamyPairB = dreamyMaterials.filter(item => item.sourceUrl === dreamySourceB);
const dreamyPairC = dreamyMaterials.filter(item => item.sourceUrl === dreamySourceC);
const dreamyPairD = dreamyMaterials.filter(item => item.sourceUrl === dreamySourceD);
const invalidDreamy = dreamyMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![dreamySource, dreamySourceB, dreamySourceC, dreamySourceD].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 四组话题按各自原帖保留：Gany_Lee 只有 #DreamyFruitTeaXLenaMiu；_09jannn 两帖另有小写 #miunatsha；
 * 1125percent_ 有 #LenaMiu / 泰文话题 / 大写 #MiuNatsha（不擅自统一大小写）。 */
const dreamyTagsOk = dreamyPairA.every(item => item.tags?.length === 1 && item.tags[0] === "DreamyFruitTeaXLenaMiu") &&
  dreamyPairB.every(item => item.tags?.length === 2 && item.tags.includes("DreamyFruitTeaXLenaMiu") && item.tags.includes("miunatsha")) &&
  dreamyPairC.every(item => item.tags?.length === 2 && item.tags.includes("DreamyFruitTeaXLenaMiu") && item.tags.includes("miunatsha")) &&
  dreamyPairD.every(item => item.tags?.length === 4 &&
    ["DreamyFruitTeaXLenaMiu", "LenaMiu", "ลีน่าหมิว", "MiuNatsha"].every(tag => item.tags.includes(tag)));
if (dreamyMaterials.length !== 14 || dreamyPairA.length !== 4 || dreamyPairB.length !== 4 || dreamyPairC.length !== 2 || dreamyPairD.length !== 4 || invalidDreamy.length || !dreamyTagsOk) {
  throw new Error("11/23 DREAMY LOY KRATHONG 物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/dreamy-loy-krathong-2026-11-23";
handlers.hashchange();
const dreamyGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if ((dreamyGallery.match(/图片合集 · 4 张/g) || []).length !== 3 ||
    (dreamyGallery.match(/图片合集 · 2 张/g) || []).length !== 1 ||
    !dreamyGallery.includes("图片来源：Gany_Lee 的帖子") ||
    !dreamyGallery.includes(dreamySource) ||
    !dreamyGallery.includes("图片来源：_09jannn 的帖子") ||
    !dreamyGallery.includes(dreamySourceB) ||
    !dreamyGallery.includes(dreamySourceC) ||
    !dreamyGallery.includes("图片来源：1125percent_ 的帖子") ||
    !dreamyGallery.includes(dreamySourceD) ||
    (dreamyGallery.match(/brand-gallery--4/g) || []).length !== 3 ||
    (dreamyGallery.match(/brand-gallery--2/g) || []).length !== 1 ||
    dreamyGallery.includes("<strong>") ||
    (dreamyGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 4 ||
    (dreamyGallery.match(/class="brand-gallery-item/g) || []).length !== 14 ||
    (dreamyGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("11/23 活动图集卡片未正确聚合或来源标注有误");
}
console.log("DREAMY LOY KRATHONG 11/23 event verified: four gallery cards (4 + 4 + 2 + 4 images), with source credits.");

const bdpMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "lena-miu-birthday-party-2026-11-22");
const bdpSource = "https://x.com/gaschill/status/2124467219317018694";
const bdpSourceB = "https://x.com/kauw_brotchen/status/2124547257886470514";
const bdpSourceC = "https://x.com/miunatsha_fans/status/2124818413373849691";
const bdpSourceD = "https://x.com/gany_lee/status/2124936711730020495";
const bdpGaschill = bdpMaterials.filter(item => item.sourceUrl === bdpSource);
const bdpKauw = bdpMaterials.filter(item => item.sourceUrl === bdpSourceB);
const bdpFans = bdpMaterials.filter(item => item.sourceUrl === bdpSourceC);
/* Gany_Lee 回顾帖共 9 张，按用户要求只收 4 张 Miu 单人照，5 张 Lena+Miu 双人同框照不入库。 */
const bdpGany = bdpMaterials.filter(item => item.sourceUrl === bdpSourceD);
const bdpTags = ["LENAMIUBDParty", "miunatsha", "หมิวณัชชา", "LenaMiu"];
const bdpKauwTags = ["LENAMIUBDParty", "MiuNatsha"];
const bdpFansTags = ["LENAMIUBDParty", "MiuNatsha", "หมิวณัชชา"];
const bdpGanyTags = ["LENAMIUBDParty", "MiuNatsha", "lenalalina"];
const invalidBdp = bdpMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![bdpSource, bdpSourceB, bdpSourceC, bdpSourceD].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 四组话题按各自原帖保留：GasChill 另有 #miunatsha #LenaMiu，Kauw_Brotchen 只有 #MiuNatsha，
 * fanbase 帖另有泰文话题，Gany_Lee 回顾帖是 #MiuNatsha #lenalalina（大小写按原帖）。 */
const bdpTagsOk = bdpGaschill.every(item => item.orientation !== "landscape" &&
  item.tags?.length === bdpTags.length && bdpTags.every(tag => item.tags.includes(tag))) &&
  bdpKauw.every(item => item.tags?.length === bdpKauwTags.length && bdpKauwTags.every(tag => item.tags.includes(tag))) &&
  bdpFans.every(item => item.orientation !== "landscape" &&
    item.tags?.length === bdpFansTags.length && bdpFansTags.every(tag => item.tags.includes(tag))) &&
  bdpGany.every(item => item.orientation !== "landscape" &&
    item.tags?.length === bdpGanyTags.length && bdpGanyTags.every(tag => item.tags.includes(tag)));
const bdpLandscape = bdpMaterials.filter(item => item.orientation === "landscape");
if (bdpMaterials.length !== 28 || bdpGaschill.length !== 3 || bdpKauw.length !== 19 || bdpFans.length !== 2 ||
    bdpGany.length !== 4 || invalidBdp.length || !bdpTagsOk || bdpLandscape.length !== 2 ||
    !bdpLandscape.every(item => item.sourceUrl === bdpSourceB)) {
  throw new Error("11/22 生日派对物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/lena-miu-birthday-party-2026-11-22";
handlers.hashchange();
const bdpGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!bdpGallery.includes("图片合集 · 3 张") ||
    !bdpGallery.includes("图片合集 · 19 张") ||
    !bdpGallery.includes("图片合集 · 2 张") ||
    !bdpGallery.includes("图片合集 · 4 张") ||
    !bdpGallery.includes("图片来源：GasChill 的帖子") ||
    !bdpGallery.includes(bdpSource) ||
    !bdpGallery.includes("图片来源：Kauw_Brotchen 的帖子") ||
    !bdpGallery.includes(bdpSourceB) ||
    !bdpGallery.includes("图片来源：miunatsha_fans 的帖子") ||
    !bdpGallery.includes(bdpSourceC) ||
    !bdpGallery.includes("图片来源：Gany_Lee 的帖子") ||
    !bdpGallery.includes(bdpSourceD) ||
    !bdpGallery.includes("brand-gallery--3") ||
    !bdpGallery.includes("brand-gallery--2") ||
    (bdpGallery.match(/brand-gallery--4/g) || []).length !== 2 ||
    bdpGallery.includes("<strong>") ||
    (bdpGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 4 ||
    (bdpGallery.match(/class="brand-gallery-item/g) || []).length !== 28 ||
    (bdpGallery.match(/is-landscape/g) || []).length !== 2) {
  throw new Error("11/22 活动图集卡片未正确聚合或来源标注有误");
}
console.log("Lena & Miu Birthday Party 11/22 event verified: four gallery cards (3 + 19 + 2 + 4 images), with source credits.");

const xiaomiMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "xiaomi-haus-2026-11-18");
const xiaomiSource = "https://weibo.com/8404280456/RrYYFnXHZ";
const xiaomiSourceB = "https://x.com/gaschill/status/2123053698406547550";
const xiaomiSourceC = "https://x.com/1125percent_/status/2123047856886218899";
const xiaomiNobounds = xiaomiMaterials.filter(item => item.sourceUrl === xiaomiSource);
const xiaomiGaschill = xiaomiMaterials.filter(item => item.sourceUrl === xiaomiSourceB);
const xiaomi1125 = xiaomiMaterials.filter(item => item.sourceUrl === xiaomiSourceC);
const xiaomiSources = [xiaomiSource, xiaomiSourceB, xiaomiSourceC];
const xiaomiFourTags = ["Xiaomi18ProSeriesxLenaMiu", "LenaMiu", "ลีน่าหมิว", "MiuNatsha"];
const invalidXiaomi = xiaomiMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  !xiaomiSources.includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 三组话题按各自原帖保留：NOBOUNDS 只有 #miunatsha，GasChill 与 1125percent_ 各有四个话题。 */
const xiaomiTagsOk = xiaomiNobounds.every(item =>
  item.tags?.length === 1 && item.tags[0] === "miunatsha") &&
  xiaomiGaschill.every(item =>
    item.tags?.length === xiaomiFourTags.length && xiaomiFourTags.every(tag => item.tags.includes(tag))) &&
  xiaomi1125.every(item =>
    item.tags?.length === xiaomiFourTags.length && xiaomiFourTags.every(tag => item.tags.includes(tag)));
if (xiaomiMaterials.length !== 13 || xiaomiNobounds.length !== 9 || xiaomiGaschill.length !== 2 ||
    xiaomi1125.length !== 2 || invalidXiaomi.length || !xiaomiTagsOk) {
  throw new Error("11/18 Xiaomi HAUS 物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/xiaomi-haus-2026-11-18";
handlers.hashchange();
const xiaomiGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!xiaomiGallery.includes("图片合集 · 9 张") ||
    (xiaomiGallery.match(/图片合集 · 2 张/g) || []).length !== 2 ||
    !xiaomiGallery.includes("图片来源：NOBOUNDS丨无边界_MIU 的帖子") ||
    !xiaomiGallery.includes(xiaomiSource) ||
    !xiaomiGallery.includes("图片来源：GasChill 的帖子") ||
    !xiaomiGallery.includes(xiaomiSourceB) ||
    !xiaomiGallery.includes("图片来源：1125percent_ 的帖子") ||
    !xiaomiGallery.includes(xiaomiSourceC) ||
    !xiaomiGallery.includes("brand-gallery--4") ||
    !xiaomiGallery.includes("brand-gallery--2") ||
    xiaomiGallery.includes("<strong>") ||
    (xiaomiGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 3 ||
    (xiaomiGallery.match(/class="brand-gallery-item/g) || []).length !== 13 ||
    (xiaomiGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("11/18 小米活动图集卡片未正确聚合或来源标注有误");
}
console.log("Xiaomi HAUS 11/18 event verified: three gallery cards (9 + 2 + 2 images), with source credits.");

const wuhanMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "lena-miu-wuhan-fansign-2026-11-14");
const wuhanSource = "https://x.com/bears1ans/status/2121692621009768502";
const wuhanSourceB = "https://x.com/bears1ans/status/2123380512601641104";
const wuhanSourceC = "https://weibo.com/2801880515/RtN27s1Ds";
const wuhanTags = ["LenaMiu", "ลีน่าหมิว", "MiuNatsha", "หมิวณัชชา"];
const wuhanCoverPost = wuhanMaterials.filter(item => item.sourceUrl === wuhanSource);
const wuhanNewPost = wuhanMaterials.filter(item => item.sourceUrl === wuhanSourceB);
const wuhanWeiboPost = wuhanMaterials.filter(item => item.sourceUrl === wuhanSourceC);
const invalidWuhan = wuhanMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![wuhanSource, wuhanSourceB, wuhanSourceC].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 两组 bears1ans 原帖写了四个话题；微博补图帖只有 #miunatsha，按各自原帖保留。 */
const wuhanTagsOk = [...wuhanCoverPost, ...wuhanNewPost].every(item =>
  item.tags?.length === wuhanTags.length && wuhanTags.every(tag => item.tags.includes(tag))) &&
  wuhanWeiboPost.every(item => item.tags?.length === 1 && item.tags[0] === "miunatsha");
if (wuhanMaterials.length !== 19 || wuhanCoverPost.length !== 1 || wuhanNewPost.length !== 2 ||
    wuhanWeiboPost.length !== 16 || invalidWuhan.length || !wuhanTagsOk) {
  throw new Error("11/14 武汉签售会物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/lena-miu-wuhan-fansign-2026-11-14";
handlers.hashchange();
const wuhanGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!wuhanGallery.includes("单张图片") ||
    !wuhanGallery.includes("图片合集 · 2 张") ||
    !wuhanGallery.includes("图片合集 · 16 张") ||
    !wuhanGallery.includes("图片来源：bears1ans 的帖子") ||
    !wuhanGallery.includes("图片来源：不吃豆莎包_ 的帖子") ||
    !wuhanGallery.includes(wuhanSource) ||
    !wuhanGallery.includes(wuhanSourceB) ||
    !wuhanGallery.includes(wuhanSourceC) ||
    !wuhanGallery.includes("brand-gallery--1") ||
    !wuhanGallery.includes("brand-gallery--2") ||
    !wuhanGallery.includes("brand-gallery--4") ||
    wuhanGallery.includes("<strong>") ||
    (wuhanGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 3 ||
    (wuhanGallery.match(/class="brand-gallery-item/g) || []).length !== 19 ||
    (wuhanGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("11/14 武汉签售会图集卡片未正确聚合或来源标注有误");
}
console.log("LenaMiu Wuhan Fan Signing 11/14 event verified: three gallery cards (1 + 2 + 16 images), with source credits.");

const eveMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "eveandboy-underground-2026-10-26");
const eveSource = "https://x.com/_09jannn/status/2114703753962242268";
const eveSourceB = "https://x.com/superscenenews/status/2114691062879158365";
const eveSourceC = "https://x.com/gaschill/status/2114774313018773832";
const eveSourceD = "https://x.com/_09jannn/status/2114915811580379177";
const eve09jannn = eveMaterials.filter(item => item.sourceUrl === eveSource);
const eveSuperscene = eveMaterials.filter(item => item.sourceUrl === eveSourceB);
const eveGaschill = eveMaterials.filter(item => item.sourceUrl === eveSourceC);
const eve09jannn2 = eveMaterials.filter(item => item.sourceUrl === eveSourceD);
const eveSupersceneTags = ["EVEANDBOYxLenaMiu", "LenaMiu", "MiuNatsha", "Lalinalena",
  "EVEANDBOYTheUndergroundSQ1", "EVEANDBOY", "EVEANDBOYSQ1"];
const eveGaschillTags = ["EVEANDBOYxLenaMiu", "MiuNatsha", "หมิวณัชชา"];
const eve09jannnTags = ["EVEANDBOYxLenaMiu", "miunatsha"];
const invalidEve = eveMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![eveSource, eveSourceB, eveSourceC, eveSourceD].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 四组话题按各自原帖保留：_09jannn 两帖各两个、superscenenews 七个、GasChill 三个。 */
const eveTagsOk = [...eve09jannn, ...eve09jannn2].every(item =>
  item.tags?.length === eve09jannnTags.length && eve09jannnTags.every(tag => item.tags.includes(tag))) &&
  eveSuperscene.every(item =>
    item.tags?.length === eveSupersceneTags.length && eveSupersceneTags.every(tag => item.tags.includes(tag))) &&
  eveGaschill.every(item =>
    item.tags?.length === eveGaschillTags.length && eveGaschillTags.every(tag => item.tags.includes(tag)));
if (eveMaterials.length !== 9 || eve09jannn.length !== 2 || eveSuperscene.length !== 2 ||
    eveGaschill.length !== 2 || eve09jannn2.length !== 3 || invalidEve.length || !eveTagsOk) {
  throw new Error("10/26 EVEANDBOY 物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/eveandboy-underground-2026-10-26";
handlers.hashchange();
const eveGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if ((eveGallery.match(/图片合集 · 2 张/g) || []).length !== 3 ||
    !eveGallery.includes("图片合集 · 3 张") ||
    !eveGallery.includes("图片来源：_09jannn 的帖子") ||
    !eveGallery.includes(eveSource) ||
    !eveGallery.includes(eveSourceD) ||
    !eveGallery.includes("图片来源：superscenenews 的帖子") ||
    !eveGallery.includes(eveSourceB) ||
    !eveGallery.includes("图片来源：GasChill 的帖子") ||
    !eveGallery.includes(eveSourceC) ||
    !eveGallery.includes("brand-gallery--2") ||
    !eveGallery.includes("brand-gallery--3") ||
    eveGallery.includes("<strong>") ||
    (eveGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 4 ||
    (eveGallery.match(/class="brand-gallery-item/g) || []).length !== 9 ||
    (eveGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("10/26 EVEANDBOY 图集卡片未正确聚合或来源标注有误");
}
console.log("EVEANDBOY 10/26 event verified: four gallery cards (2 + 2 + 2 + 3 images), with source credits.");

const plsMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "pls-love-promotion-2026-10-30");
const plsSource = "https://x.com/1125percent_/status/2116486196440522804";
const plsSourceB = "https://x.com/lamoon_lm/status/2116379069818482757";
const plsSourceC = "https://x.com/renaissancef_/status/2116682696873435463";
const plsSourceD = "https://x.com/_09jannn/status/2116164750220632185";
const pls1125 = plsMaterials.filter(item => item.sourceUrl === plsSource);
const plsLamoon = plsMaterials.filter(item => item.sourceUrl === plsSourceB);
const plsRenaissance = plsMaterials.filter(item => item.sourceUrl === plsSourceC);
const pls09jannn = plsMaterials.filter(item => item.sourceUrl === plsSourceD);
const plsTags = ["PlsLoveรักได้ไหมFinalEP", "LenaMiu", "ลีน่าหมิว", "MiuNatsha"];
const plsLamoonTags = ["PlsLoveรักได้ไหมFinalEP", "miunatsha"];
const plsRenaissanceTags = ["PlsLoveรักได้ไหมFinalEP", "LenaMiu", "ลีน่าหมิว", "Miunatsha"];
const pls09jannnTags = ["PlsLoveรักได้ไหมFinalEP", "miunatsha"];
const invalidPls = plsMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![plsSource, plsSourceB, plsSourceC, plsSourceD].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 四组话题按各自原帖保留：1125percent_ 四个（MiuNatsha）、Lamoon_LM 两个（miunatsha 小写）、
   RenaissanceF_ 四个（Miunatsha）、_09jannn 两个（miunatsha 小写），大小写不统一是原帖原样，不可互相改写。 */
const plsTagsOk = pls1125.every(item =>
  item.tags?.length === plsTags.length && plsTags.every(tag => item.tags.includes(tag))) &&
  plsLamoon.every(item =>
    item.tags?.length === plsLamoonTags.length && plsLamoonTags.every(tag => item.tags.includes(tag))) &&
  plsRenaissance.every(item =>
    item.tags?.length === plsRenaissanceTags.length && plsRenaissanceTags.every(tag => item.tags.includes(tag))) &&
  pls09jannn.every(item =>
    item.tags?.length === pls09jannnTags.length && pls09jannnTags.every(tag => item.tags.includes(tag)));
if (plsMaterials.length !== 13 || pls1125.length !== 4 || plsLamoon.length !== 2 ||
    plsRenaissance.length !== 4 || pls09jannn.length !== 3 || invalidPls.length || !plsTagsOk) {
  throw new Error("10/30 PLS Love 终映会物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/pls-love-promotion-2026-10-30";
handlers.hashchange();
const plsGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if ((plsGallery.match(/图片合集 · 4 张/g) || []).length !== 2 ||
    (plsGallery.match(/图片合集 · 2 张/g) || []).length !== 1 ||
    (plsGallery.match(/图片合集 · 3 张/g) || []).length !== 1 ||
    !plsGallery.includes("图片来源：1125percent_ 的帖子") ||
    !plsGallery.includes(plsSource) ||
    !plsGallery.includes("图片来源：Lamoon_LM 的帖子") ||
    !plsGallery.includes(plsSourceB) ||
    !plsGallery.includes("图片来源：RenaissanceF_ 的帖子") ||
    !plsGallery.includes(plsSourceC) ||
    !plsGallery.includes("图片来源：_09jannn 的帖子") ||
    !plsGallery.includes(plsSourceD) ||
    !plsGallery.includes("brand-gallery--4") ||
    !plsGallery.includes("brand-gallery--2") ||
    !plsGallery.includes("brand-gallery--3") ||
    plsGallery.includes("<strong>") ||
    (plsGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 4 ||
    (plsGallery.match(/class="brand-gallery-item/g) || []).length !== 13 ||
    (plsGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("10/30 PLS Love 终映会图集卡片未正确聚合或来源标注有误");
}
console.log("PLS Love Promotion 10/30 event verified: four gallery cards (4 + 2 + 4 + 3 images), with source credits.");

const snatchMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "snatch-launch-2026-09-24");
const snatchSource = "https://x.com/miunatsha_fans/status/2103122063552864321";
const snatchSourceB = "https://x.com/webmixmaya/status/2103127433474121748";
const snatchSourceC = "https://x.com/_09jannn/status/2103109280845169142";
const snatchSourceD = "https://x.com/weed_ent/status/2103102737265426565";
const snatchFans = snatchMaterials.filter(item => item.sourceUrl === snatchSource);
const snatchWeb = snatchMaterials.filter(item => item.sourceUrl === snatchSourceB);
const snatch09 = snatchMaterials.filter(item => item.sourceUrl === snatchSourceC);
const snatchWeed = snatchMaterials.filter(item => item.sourceUrl === snatchSourceD);
const snatchTags = ["MiuXSnatchTH"];
const snatchWebTags = ["MiuXSnatchTH", "MiuNatsha", "หมิวณัชชา", "SnatchTheNewStandard", "SnatchTH"];
const snatch09Tags = ["MiuXSnatchTH", "MiuNatsha"];
const snatchWeedTags = ["MiuXSnatchTH", "MiuNatsha", "SnatchTH", "SnatchTheNewStandard"];
const invalidSnatch = snatchMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![snatchSource, snatchSourceB, snatchSourceC, snatchSourceD].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true ||
  (item.sourceUrl !== snatchSourceD && item.orientation === "landscape") ||
  (item.sourceUrl === snatchSourceD && item.orientation !== "landscape") ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 四组话题按各自原帖保留：miunatsha_fans 1 个，webmixmaya 5 个，_09jannn 2 个，WEED_ENT 4 个（顺序不同），不互相改写。 */
const snatchTagsOk = snatchFans.every(item =>
  item.tags?.length === snatchTags.length && snatchTags.every(tag => item.tags.includes(tag))) &&
  snatchWeb.every(item =>
    item.tags?.length === snatchWebTags.length && snatchWebTags.every(tag => item.tags.includes(tag))) &&
  snatch09.every(item =>
    item.tags?.length === snatch09Tags.length && snatch09Tags.every(tag => item.tags.includes(tag))) &&
  snatchWeed.every(item =>
    item.tags?.length === snatchWeedTags.length && snatchWeedTags.every(tag => item.tags.includes(tag)));
if (snatchMaterials.length !== 9 || snatchFans.length !== 1 || snatchWeb.length !== 4 || snatch09.length !== 2 || snatchWeed.length !== 2 ||
    invalidSnatch.length || !snatchTagsOk) {
  throw new Error("9/24 Snatch 发布活动物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/snatch-launch-2026-09-24";
handlers.hashchange();
const snatchGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!snatchGallery.includes("单张图片") ||
    !snatchGallery.includes("图片合集 · 4 张") ||
    !snatchGallery.includes("图片来源：miunatsha_fans 的帖子") ||
    !snatchGallery.includes(snatchSource) ||
    !snatchGallery.includes("图片来源：webmixmaya 的帖子") ||
    !snatchGallery.includes(snatchSourceB) ||
    !snatchGallery.includes("图片来源：_09jannn 的帖子") ||
    !snatchGallery.includes(snatchSourceC) ||
    !snatchGallery.includes("图片来源：WEED_ENT 的帖子") ||
    !snatchGallery.includes(snatchSourceD) ||
    !snatchGallery.includes("brand-gallery--1") ||
    !snatchGallery.includes("brand-gallery--4") ||
    (snatchGallery.match(/brand-gallery--2/g) || []).length !== 2 ||
    snatchGallery.includes("<strong>") ||
    (snatchGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 4 ||
    (snatchGallery.match(/class="brand-gallery-item/g) || []).length !== 9 ||
    (snatchGallery.match(/is-landscape/g) || []).length !== 2) {
  throw new Error("9/24 Snatch 发布活动图集卡片未正确聚合或来源标注有误");
}
console.log("Snatch Launch 9/24 event verified: four gallery cards (1 + 4 + 2 + 2 images, two landscape), with source credits.");

const blessingMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "pls-love-blessing-2026-09-09");
const blessingSource = "https://x.com/weed_ent/status/2097535107288715742";
const blessingSourceB = "https://x.com/gaschill/status/2097587148153389387";
const blessingSourceC = "https://x.com/_09jannn/status/2097587372422832187";
const blessingSourceD = "https://x.com/miunatsha_fans/status/2097669263914131552";
const blessingWeed = blessingMaterials.filter(item => item.sourceUrl === blessingSource);
const blessingGas = blessingMaterials.filter(item => item.sourceUrl === blessingSourceB);
const blessing09 = blessingMaterials.filter(item => item.sourceUrl === blessingSourceC);
const blessingFans = blessingMaterials.filter(item => item.sourceUrl === blessingSourceD);
const blessingTags = ["บวงสรวงPlsLoveรักได้ไหม", "LalinaLena", "MiuNatsha"];
const blessingGasTags = ["บวงสรวงPlsLoveรักได้ไหม", "PlsLoveรักได้ไหม", "MiuNatsha", "หมิวณัชชา"];
const blessing09Tags = ["บวงสรวงPlsLoveรักได้ไหม", "PlsLoveรักได้ไหม", "miunatsha"];
const blessingFansTags = ["บวงสรวงPlsLoveรักได้ไหม"];
const invalidBlessing = blessingMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![blessingSource, blessingSourceB, blessingSourceC, blessingSourceD].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 四组话题按各自原帖保留：WEED_ENT 3 个含 LalinaLena，GasChill 4 个含 PlsLoveรักได้ไหม 与 หมิวณัชชา，
   _09jannn 3 个且 miunatsha 小写，miunatsha_fans 只有 1 个泰文话题，不互相改写。 */
const blessingTagsOk = blessingWeed.every(item =>
  item.tags?.length === blessingTags.length && blessingTags.every(tag => item.tags.includes(tag))) &&
  blessingGas.every(item =>
    item.tags?.length === blessingGasTags.length && blessingGasTags.every(tag => item.tags.includes(tag))) &&
  blessing09.every(item =>
    item.tags?.length === blessing09Tags.length && blessing09Tags.every(tag => item.tags.includes(tag))) &&
  blessingFans.every(item =>
    item.tags?.length === blessingFansTags.length && blessingFansTags.every(tag => item.tags.includes(tag)));
if (blessingMaterials.length !== 7 || blessingWeed.length !== 2 || blessingGas.length !== 2 || blessing09.length !== 2 ||
    blessingFans.length !== 1 || invalidBlessing.length || !blessingTagsOk) {
  throw new Error("9/9 PLS Love 开机祈福仪式物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/pls-love-blessing-2026-09-09";
handlers.hashchange();
const blessingGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if ((blessingGallery.match(/图片合集 · 2 张/g) || []).length !== 3 ||
    !blessingGallery.includes("单张图片") ||
    !blessingGallery.includes("图片来源：WEED_ENT 的帖子") ||
    !blessingGallery.includes(blessingSource) ||
    !blessingGallery.includes("图片来源：GasChill 的帖子") ||
    !blessingGallery.includes(blessingSourceB) ||
    !blessingGallery.includes("图片来源：_09jannn 的帖子") ||
    !blessingGallery.includes(blessingSourceC) ||
    !blessingGallery.includes("图片来源：miunatsha_fans 的帖子") ||
    !blessingGallery.includes(blessingSourceD) ||
    (blessingGallery.match(/brand-gallery--2/g) || []).length !== 3 ||
    !blessingGallery.includes("brand-gallery--1") ||
    blessingGallery.includes("<strong>") ||
    (blessingGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 4 ||
    (blessingGallery.match(/class="brand-gallery-item/g) || []).length !== 7 ||
    (blessingGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("9/9 PLS Love 开机祈福仪式图集卡片未正确聚合或来源标注有误");
}
console.log("PLS Love Blessing 9/9 event verified: four gallery cards (2 + 2 + 2 + 1 images), with source credits.");

const yentMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "y-entertain-awards-2026-09-03");
const yentSource = "https://x.com/_09jannn/status/2095482254982336600";
const yentSourceB = "https://x.com/gaschill/status/2095742686359957667";
const yentSourceC = "https://x.com/gaschill/status/2095692114940293606";
const yent09 = yentMaterials.filter(item => item.sourceUrl === yentSource);
const yentGasBw = yentMaterials.filter(item => item.sourceUrl === yentSourceB);
const yentGasColor = yentMaterials.filter(item => item.sourceUrl === yentSourceC);
const yentTags = ["YEntertainAwardsxLenaMiu", "miunatsha"];
const yentGasTags = ["YEntertainAwardsxLenaMiu", "YEntertainAwards2026", "MiuNatsha", "หมิวณัชชา"];
const invalidYent = yentMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![yentSource, yentSourceB, yentSourceC].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 三组话题按各自原帖保留：_09jannn 2 个且 miunatsha 小写，两个 GasChill 帖各 4 个含 MiuNatsha 大写与泰文，
   不互相改写。两个 GasChill 帖 linkZh 相同，靠 sourceUrl 区分。 */
const yentTagsOk = yent09.every(item =>
  item.tags?.length === yentTags.length && yentTags.every(tag => item.tags.includes(tag))) &&
  yentGasBw.every(item =>
    item.tags?.length === yentGasTags.length && yentGasTags.every(tag => item.tags.includes(tag))) &&
  yentGasColor.every(item =>
    item.tags?.length === yentGasTags.length && yentGasTags.every(tag => item.tags.includes(tag)));
if (yentMaterials.length !== 6 || yent09.length !== 2 || yentGasBw.length !== 2 || yentGasColor.length !== 2 ||
    invalidYent.length || !yentTagsOk) {
  throw new Error("9/3 Y Entertain Awards 物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/y-entertain-awards-2026-09-03";
handlers.hashchange();
const yentGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if ((yentGallery.match(/图片合集 · 2 张/g) || []).length !== 3 ||
    !yentGallery.includes("图片来源：_09jannn 的帖子") ||
    !yentGallery.includes(yentSource) ||
    (yentGallery.match(/图片来源：GasChill 的帖子/g) || []).length !== 2 ||
    !yentGallery.includes(yentSourceB) ||
    !yentGallery.includes(yentSourceC) ||
    (yentGallery.match(/brand-gallery--2/g) || []).length !== 3 ||
    yentGallery.includes("<strong>") ||
    (yentGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 3 ||
    (yentGallery.match(/class="brand-gallery-item/g) || []).length !== 6 ||
    (yentGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("9/3 Y Entertain Awards 图集卡片未正确聚合或来源标注有误");
}
console.log("Y Entertain Awards 9/3 event verified: three gallery cards (2 + 2 + 2 images), with source credits.");

const aura10Materials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "aura-no10-2026-08-28");
const aura10Source = "https://x.com/gaschill/status/2093554774075711799";
const aura10SourceB = "https://x.com/pless9988/status/2093305250220585137";
const aura10Gas = aura10Materials.filter(item => item.sourceUrl === aura10Source);
const aura10Pless = aura10Materials.filter(item => item.sourceUrl === aura10SourceB);
const aura10Tags = ["AuraNo10xLenaMiu", "หมิวณัชชา", "MiuNatsha"];
const aura10PlessTags = ["AuraNo10xLenaMiu", "MiuNatSha", "หมิวณัชชา"];
const invalidAura10 = aura10Materials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![aura10Source, aura10SourceB].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 两组话题按各自原帖保留，大小写与顺序都不同：GasChill 是 MiuNatsha（末尾 sha 小写）且顺序为泰文在前，
   PleSS9988 是 MiuNatSha（大写 S）且顺序为 MiuNatSha 在泰文前，不互相改写。 */
const aura10TagsOk = aura10Gas.every(item =>
  item.tags?.length === aura10Tags.length && aura10Tags.every(tag => item.tags.includes(tag))) &&
  aura10Pless.every(item =>
    item.tags?.length === aura10PlessTags.length && aura10PlessTags.every(tag => item.tags.includes(tag)));
if (aura10Materials.length !== 5 || aura10Gas.length !== 3 || aura10Pless.length !== 2 ||
    invalidAura10.length || !aura10TagsOk) {
  throw new Error("8/28 Aura No.10 活动物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/aura-no10-2026-08-28";
handlers.hashchange();
const aura10Gallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!aura10Gallery.includes("图片合集 · 3 张") ||
    !aura10Gallery.includes("图片合集 · 2 张") ||
    !aura10Gallery.includes("图片来源：GasChill 的帖子") ||
    !aura10Gallery.includes(aura10Source) ||
    !aura10Gallery.includes("图片来源：PleSS9988 的帖子") ||
    !aura10Gallery.includes(aura10SourceB) ||
    !aura10Gallery.includes("brand-gallery--3") ||
    !aura10Gallery.includes("brand-gallery--2") ||
    aura10Gallery.includes("<strong>") ||
    (aura10Gallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 2 ||
    (aura10Gallery.match(/class="brand-gallery-item/g) || []).length !== 5 ||
    (aura10Gallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("8/28 Aura No.10 活动图集卡片未正确聚合或来源标注有误");
}
console.log("Aura No.10 8/28 event verified: two gallery cards (3 + 2 images), with source credits.");

const sgFmMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "lena-miu-singapore-fanmeeting-2026-08-22");
const sgFmSource = "https://x.com/miunatsha_fans/status/2091212231979704812";
const sgFmSourceB = "https://x.com/zitmumu/status/2091863677180014846";
const sgFmSourceC = "https://x.com/rgntj/status/2091180598719340709";
const sgFmSourceD = "https://x.com/miunatsha_fans/status/2091526671342129239";
const sgFmSourceE = "https://x.com/vivivivianx_x/status/2091115583802941644";
const sgFmFans = sgFmMaterials.filter(item => item.sourceUrl === sgFmSource);
const sgFmZit = sgFmMaterials.filter(item => item.sourceUrl === sgFmSourceB);
const sgFmRgntj = sgFmMaterials.filter(item => item.sourceUrl === sgFmSourceC);
const sgFmFansSingle = sgFmMaterials.filter(item => item.sourceUrl === sgFmSourceD);
const sgFmVivi = sgFmMaterials.filter(item => item.sourceUrl === sgFmSourceE);
const sgFmTags = ["LenaMiu1stFMinSingapore", "MiuNatsha", "หมิวณัชชา"];
const sgFmZitTags = ["LenaMiu1stFMinSingapore", "LenaMiu", "ลีน่าหมิว", "MiuNatsha"];
const sgFmRgntjTags = ["LenaMiu1stFMinSingapore", "LenaMiu", "ลีน่าหมิว", "MiuNatsha", "หมิวณัชชา"];
const sgFmViviTags = ["LenaMiu1stFMinSingapore", "LenaMiu", "ลีน่าหมิว", "MiuNatsha", "หมิวณัชชา"];
const invalidSgFm = sgFmMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![sgFmSource, sgFmSourceB, sgFmSourceC, sgFmSourceD, sgFmSourceE].includes(item.sourceUrl) || !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
/* 五组话题按各自原帖保留：miunatsha_fans 两帖各 3 个含 หมิวณัชชา，ziTmumu 4 个含 LenaMiu 与 ลีน่าหมิว，
   rgntj 与 vivivivianx_x 各 5 个含两类泰文话题，不互相改写。 */
const sgFmTagsOk = sgFmFans.every(item =>
  item.tags?.length === sgFmTags.length && sgFmTags.every(tag => item.tags.includes(tag))) &&
  sgFmFansSingle.every(item =>
    item.tags?.length === sgFmTags.length && sgFmTags.every(tag => item.tags.includes(tag))) &&
  sgFmZit.every(item =>
    item.tags?.length === sgFmZitTags.length && sgFmZitTags.every(tag => item.tags.includes(tag))) &&
  sgFmRgntj.every(item =>
    item.tags?.length === sgFmRgntjTags.length && sgFmRgntjTags.every(tag => item.tags.includes(tag))) &&
  sgFmVivi.every(item =>
    item.tags?.length === sgFmViviTags.length && sgFmViviTags.every(tag => item.tags.includes(tag)));
if (sgFmMaterials.length !== 11 || sgFmFans.length !== 2 || sgFmFansSingle.length !== 1 ||
    sgFmZit.length !== 1 || sgFmRgntj.length !== 3 || sgFmVivi.length !== 4 ||
    invalidSgFm.length || !sgFmTagsOk) {
  throw new Error("8/22 新加坡首次粉丝见面会物料数量、图片文件、来源标注、话题或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/lena-miu-singapore-fanmeeting-2026-08-22";
handlers.hashchange();
const sgFmGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!sgFmGallery.includes("图片合集 · 2 张") ||
    !sgFmGallery.includes("单张图片") ||
    !sgFmGallery.includes("图片合集 · 3 张") ||
    !sgFmGallery.includes("图片合集 · 4 张") ||
    !sgFmGallery.includes("图片来源：miunatsha_fans 的帖子") ||
    !sgFmGallery.includes(sgFmSource) ||
    !sgFmGallery.includes(sgFmSourceD) ||
    !sgFmGallery.includes("图片来源：ziTmumu 的帖子") ||
    !sgFmGallery.includes(sgFmSourceB) ||
    !sgFmGallery.includes("图片来源：rgntj 的帖子") ||
    !sgFmGallery.includes(sgFmSourceC) ||
    !sgFmGallery.includes("图片来源：vivivivianx_x 的帖子") ||
    !sgFmGallery.includes(sgFmSourceE) ||
    !sgFmGallery.includes("brand-gallery--2") ||
    !sgFmGallery.includes("brand-gallery--1") ||
    !sgFmGallery.includes("brand-gallery--3") ||
    !sgFmGallery.includes("brand-gallery--4") ||
    sgFmGallery.includes("<strong>") ||
    (sgFmGallery.match(/单张图片/g) || []).length !== 2 ||
    (sgFmGallery.match(/brand-gallery--1/g) || []).length !== 2 ||
    (sgFmGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 5 ||
    (sgFmGallery.match(/class="brand-gallery-item/g) || []).length !== 11 ||
    (sgFmGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("8/22 新加坡首次粉丝见面会图集卡片未正确聚合或来源标注有误");
}
console.log("Singapore 1st FM 8/22 event verified: five gallery cards (2 + 1 + 3 + 1 + 4 images), with source credits.");

/* 官方行程物料按活动分文件维护，汇总器负责拍平；主行程文件不再混合存放。 */
const splitEventIds = [
  "aurabangkok-2026-07-18",
  "girls-cup-2026-08-01",
  "vaseline-pro-derma-2026-08-07",
  "weibo-gala-2026-08-08",
  "legacy-2026-08-13",
  "lena-miu-singapore-fanmeeting-2026-08-22",
  "aura-no10-2026-08-28",
  "y-entertain-awards-2026-09-03",
  "pls-love-blessing-2026-09-09",
  "pls-love-premiere-2026-09-11",
  "head-shoulders-plus-2026-09-14",
  "central-beauty-awards-2026-08-27",
  "snatch-launch-2026-09-24",
  "amr-de-saison-2026-09-30",
  "flex-1045-2026-10-02",
  "chanel-paris-fashion-week-2026-10-05",
  "onitsuka-tiger-popup-2026-10-15",
  "fan-scene-tee-yod-2026-10-15",
  "keb-dao-caltex-2026-10-19",
  "lena-miu-taipei-fanmeeting-2026-10-23",
  "eveandboy-underground-2026-10-26",
  "pls-love-promotion-2026-10-30",
  "lena-miu-wuhan-fansign-2026-11-14",
  "ch3-calendar-signing-2026-11-17",
  "longchamp-green-popup-2026-11-18",
  "xiaomi-haus-2026-11-18",
  "lena-miu-birthday-party-2026-11-22",
  "dreamy-loy-krathong-2026-11-23",
  "iconsiam-loy-krathong-2026-11-24"
];
const schedulePage = context.window.MIU_ARCHIVE_CONTENT.pages.schedule;
const eventSections = context.window.MIU_ARCHIVE_CONTENT.events || {};
if (schedulePage.materials) {
  throw new Error("行程物料不应再堆在 pages/schedule.js 的 materials 数组中");
}
if (Object.keys(eventSections).length !== splitEventIds.length ||
    splitEventIds.some(id => !Array.isArray(eventSections[id]?.materials))) {
  throw new Error("每个有物料的活动都应在 schedule/<eventId>.js 中单独维护");
}
const splitTotal = splitEventIds.reduce((sum, id) => sum + eventSections[id].materials.length, 0);
const flattenedSchedule = context.window.MIU_ARCHIVE_DATA.materials.filter(item => item.category === "schedule");
if (splitTotal !== 310 || flattenedSchedule.length !== splitTotal) {
  throw new Error("活动物料分文件与汇总数据数量不一致");
}
console.log(`Schedule material architecture verified: one file per event, ${splitTotal} materials flattened.`);
