# 内容数据结构

页面内容已经从单一的 `content.js` 拆开。

- `site.js`：全站更新时间等公共元信息。
- `pages/artist.js`：艺人档案。
- `pages/works.js`：影视作品。
- `pages/schedule.js`：行程、活动封面、来源、趋势标签，以及以后与行程关联的物料。
- `pages/upcoming.js`：待公布内容。
- `pages/hashtags.js`：话题标签。
- `pages/albums.js`、`shows.js`、`merch.js`、`news.js`：各集合页面自己的物料。
- `brands/<brand>.js`：单个品牌的详情与全部品牌物料。
- `content.js`：兼容入口，只负责把以上文件汇总成页面当前使用的数据结构，不在这里新增内容。
- `content.bundle.js`：自动生成的浏览器数据包，不要直接编辑。

新增品牌时，新建 `brands/<brand>.js`，并在 `index.html` 的品牌数据脚本区域、`content.js` 之前引入。新增普通页面内容时，直接编辑 `pages/` 下对应文件；若新增了文件，同样在 `index.html` 的页面数据脚本区域引入即可，汇总器会自动收集其中的 `materials`。

修改任何数据文件后运行 `npm run build:data`。浏览器只加载生成后的 `content.bundle.js`，因此直接通过 `file://` 打开时也不依赖多个本地脚本的执行顺序。
