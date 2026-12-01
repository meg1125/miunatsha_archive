# MIU ARCHIVE

Miu Natsha 的中英双语纯前端资料馆。没有数据库、登录、后台或后端 API；浏览器直接读取 `dist/data/content.js` 中的数据。

## 页面结构

顶部栏目包含艺人档案、资讯媒体、官方行程、即将到来、影视作品、品牌合作、节目综艺、官方周边、话题标签和影像相册。

「官方行程」中的每条行程都带有相关物料入口，可直接进入该行程的图片、视频、文字和外部链接集合。

## 本地预览

```bash
npm start
```

访问 <http://127.0.0.1:3210>。这里的 Python 进程仅用于本地提供静态文件，不是业务后端。

## 如何添加物料

1. 打开 `dist/data/content.js`。
2. 在 `materials` 数组中复制一条现有记录。
3. 修改 `id`、中英文标题、日期、类型、栏目、摘要、标签和原始来源。品牌合作物料还需填写 `brandZh` 与 `brandEn`，页面会自动按品牌分组。
4. 图片或视频放进 `dist/assets/media/`，并把 `src` 写为 `./assets/media/文件名`。
5. 如果物料属于某次行程，把 `eventId` 写成该行程在 `events` 中的 `id`；普通物料留空。

物料类型：`image`、`video`、`text`、`link`。

栏目值：`news`、`works`、`brands`、`shows`、`merch`、`albums`。

示例：

```js
{
  id: "miu-brand-event-2026-video-01",
  titleZh: "活动现场视频",
  titleEn: "Event Video",
  date: "2026-09-18",
  type: "video",
  category: "brands",
  brandZh: "品牌中文名",
  brandEn: "Brand Name",
  eventId: "miu-brand-event-2026",
  summaryZh: "现场公开视频。",
  summaryEn: "Public video from the event.",
  tags: ["品牌活动", "现场"],
  sourceUrl: "https://原始发布地址",
  src: "./assets/media/miu-brand-event-2026-video-01.mp4",
  poster: "./assets/media/miu-brand-event-2026-video-01-cover.jpg"
}
```

## 如何添加行程

在同一个文件的 `events` 数组中复制记录并修改。只录入官方公开活动，`sourceUrl` 必须指向官方公告；所有相关物料使用相同的 `eventId`。

品牌合作与行程彼此独立，不会从活动名称自动判断品牌。当前品牌分类在 `brandPartners` 中维护；添加品牌物料时，`brandZh` 和 `brandEn` 必须与其中的名称一致，页面才会将其放进对应品牌分组。

## 检查与部署

```bash
npm run check
docker compose up -d --build
```

Docker 仅使用 Nginx 提供 `dist/` 静态文件。也可以把 `dist/` 整个上传到任何静态托管服务或云服务器的 Web 根目录。

上线前请替换示例内容与肖像占位，只使用有权公开的图片和视频。面向中国大陆部署时，按服务器所在地完成域名备案与合规配置；视频较多时建议用对象存储与 CDN，仍不需要改变页面的数据结构。
# miunatsha_archive
