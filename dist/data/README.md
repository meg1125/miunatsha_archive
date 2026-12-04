# 内容数据结构

页面内容已经从单一的 `content.js` 拆开。

- `site.js`：全站更新时间等公共元信息。
- `pages/artist.js`：艺人档案。
- `pages/works.js`：影视作品。
- `pages/schedule.js`：行程列表、活动封面、来源与趋势标签（不再存放物料）。
- `schedule/<eventId>.js`：单场官方行程活动的全部物料，一场活动一个文件；`eventId` 与 `events` 中的活动 id 一致。
- `pages/upcoming.js`：待公布内容。
- `pages/hashtags.js`：话题标签。
- `pages/shows.js`、`pages/merch.js`、`pages/news.js`：各集合页面自己的物料。
- `brands/<brand>.js`：单个品牌的详情与全部品牌物料。
- `content.js`：兼容入口，把 `brands/`、各行程活动文件与 `pages/` 的 `materials` 汇总成页面当前使用的数据结构，不在这里新增内容。
- `content.bundle.js`：自动生成的浏览器数据包，不要直接编辑。

新增品牌时，新建 `brands/<brand>.js`；新增某场行程的物料时，新建 `schedule/<eventId>.js`。这两类文件都会被 `scripts/build-data.mjs` 自动扫描并按文件名排序加入数据包，无需手动登记引入顺序，`content.js` 会自动收集其中的 `materials`。新增普通页面内容时，直接编辑 `pages/` 下对应文件。

修改任何数据文件后运行 `npm run build:data`。浏览器只加载生成后的 `content.bundle.js`，因此直接通过 `file://` 打开时也不依赖多个本地脚本的执行顺序。
