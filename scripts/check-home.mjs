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
const invalidTaipei = taipeiMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  item.sourceUrl !== taipeiSource || !item.linkZh?.includes("图片来源"));
if (taipeiMaterials.length !== 4 || invalidTaipei.length) {
  throw new Error("10/23 台北粉丝见面会物料数量、图片文件或来源标注有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/lena-miu-taipei-fanmeeting-2026-10-23";
handlers.hashchange();
const taipeiGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if (!taipeiGallery.includes("图片合集 · 4 张") ||
    !taipeiGallery.includes("LENAMIU LOVE MEETS IN TAIPEI") ||
    !taipeiGallery.includes("图片来源：beefclenamiu 的帖子") ||
    !taipeiGallery.includes(taipeiSource) ||
    (taipeiGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 1 ||
    (taipeiGallery.match(/class="brand-gallery-item/g) || []).length !== 4 ||
    (taipeiGallery.match(/<strong>/g) || []).length !== 1) {
  throw new Error("10/23 活动图集卡片未正确聚合或来源标注有误");
}
console.log("Taipei 10/23 event verified: one gallery card with 4 images and source credit.");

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

const vslMaterials = context.window.MIU_ARCHIVE_DATA.materials
  .filter(item => item.eventId === "vaseline-pro-derma-2026-08-07");
const vslSource = "https://x.com/lenamiu_ch3/status/2085757539967479933";
const vslSourceB = "https://x.com/saowhyy_/status/2085708181582524744";
const vslOfficial = vslMaterials.filter(item => item.sourceUrl === vslSource);
const vslFan = vslMaterials.filter(item => item.sourceUrl === vslSourceB);
const invalidVsl = vslMaterials.filter(item =>
  !item.src || !fs.existsSync(`dist/${item.src.replace(/^\.\//, "")}`) ||
  ![vslSource, vslSourceB].includes(item.sourceUrl) ||
  !item.linkZh?.includes("图片来源") || !item.linkEn ||
  item.hideSource === true || item.orientation === "landscape" ||
  item.titleZh || item.titleEn || item.sourceTitleZh || item.sourceTitleEn);
if (vslMaterials.length !== 4 || vslOfficial.length !== 2 || vslFan.length !== 2 || invalidVsl.length) {
  throw new Error("8/7 Vaseline Pro Derma 物料数量、图片文件、来源标注或无标题有误");
}
nodes.set("#eventMaterials", makeNode());
location.hash = "#schedule/vaseline-pro-derma-2026-08-07";
handlers.hashchange();
const vslGallery = nodes.get("#eventMaterials").children
  .find(child => child.className === "brand-gallery-list event-gallery-list")?.innerHTML || "";
if ((vslGallery.match(/图片合集 · 2 张/g) || []).length !== 2 ||
    !vslGallery.includes("图片来源：LenaMiu_CH3 的帖子") ||
    !vslGallery.includes(vslSource) ||
    !vslGallery.includes("图片来源：SaoWhyy_ 的帖子") ||
    !vslGallery.includes(vslSourceB) ||
    vslGallery.includes("<strong>") ||
    (vslGallery.match(/class="brand-gallery brand-gallery--/g) || []).length !== 2 ||
    (vslGallery.match(/class="brand-gallery-item/g) || []).length !== 4 ||
    (vslGallery.match(/is-landscape/g) || []).length !== 0) {
  throw new Error("8/7 活动图集卡片未正确聚合或来源标注有误");
}
console.log("Vaseline Pro Derma 8/7 event verified: two gallery cards (2 + 2 images), with source credits.");

/* 官方行程物料按活动分文件维护，汇总器负责拍平；主行程文件不再混合存放。 */
const splitEventIds = [
  "vaseline-pro-derma-2026-08-07",
  "central-beauty-awards-2026-08-27",
  "amr-de-saison-2026-09-30",
  "chanel-paris-fashion-week-2026-10-05",
  "onitsuka-tiger-popup-2026-10-15",
  "keb-dao-caltex-2026-10-19",
  "lena-miu-taipei-fanmeeting-2026-10-23",
  "ch3-calendar-signing-2026-11-17",
  "longchamp-green-popup-2026-11-18",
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
if (splitTotal !== 93 || flattenedSchedule.length !== splitTotal) {
  throw new Error("活动物料分文件与汇总数据数量不一致");
}
console.log("Schedule material architecture verified: one file per event, 93 materials flattened.");
