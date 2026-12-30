(async () => {
  "use strict";

  const jsonCache = new Map();
  const fetchJson = url => {
    if (!jsonCache.has(url)) {
      const localData = window.MIU_ARCHIVE_FILES?.[url];
      jsonCache.set(url, localData !== undefined
        ? Promise.resolve(localData)
        : fetch(url).then(response => {
          if (!response.ok) throw new Error(`Failed to load ${url}: ${response.status}`);
          return response.json();
        }));
    }
    return jsonCache.get(url);
  };
  const data = await fetchJson("./data/site.json");
  const app = document.querySelector("#app");
  const nav = document.querySelector("#categoryNav");
  const dialog = document.querySelector("#searchDialog");
  const globalSearch = document.querySelector("#globalSearch");
  const searchResults = document.querySelector("#searchResults");

  const categories = [
    { id: "artist", icon: "♙", zh: "艺人档案", en: "Artist" },
    { id: "schedule", icon: "▦", zh: "官方行程", en: "Schedule" },
    { id: "upcoming", icon: "✦", zh: "未来行程", en: "Coming Up" },
    { id: "works", icon: "▰", zh: "影视作品", en: "Works" },
    { id: "brands", icon: "▣", zh: "品牌合作", en: "Brands" },
    { id: "magazines", icon: "▤", zh: "时尚杂志", en: "Magazines" },
    { id: "shows", icon: "▱", zh: "节目综艺", en: "Shows" },
    { id: "hashtags", icon: "#", zh: "话题标签", en: "Hashtags" }
  ];

  const labels = {
    image: ["图片", "PHOTO"], video: ["视频", "VIDEO"], text: ["文字", "TEXT"], link: ["链接", "LINK"],
    completed: ["已完成", "COMPLETED"], upcoming: ["尚未开始", "COMING UP"]
  };

  let lang = localStorage.getItem("miu-archive-lang") || "zh";
  let selectedEvent = null;
  let searchIndex = null;
  const pick = (zh, en) => lang === "zh" ? zh : (en || zh);
  const esc = (value = "") => String(value).replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
  const localized = (item, field) => pick(item[`${field}Zh`], item[`${field}En`]);
  const formatDate = (value) => new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en-GB", { year: "numeric", month: "short", day: "2-digit" }).format(new Date(`${value}T12:00:00`));
  const hasLocation = value => value && !["待公布", "待确认", "tba", "to be announced", "to be confirmed"].includes(String(value).trim().toLowerCase());
  const eventLocation = event => [...new Set([event.city, event.venue].filter(hasLocation))].map(esc).join(" · ");
  const brandName = partner => pick(partner.zh, partner.en);
  const materialCount = eventId => data.eventRefs.find(item => item.id === eventId)?.materialCount || 0;
  const mediaUrl = (media, width) => media ? `./assets/media/${media.key}-${width}.webp` : "";
  const responsiveImage = (media, alt, sizes = "(max-width:640px) 100vw, 50vw", eager = false) => media ? `<img
    src="${esc(mediaUrl(media,960))}"
    srcset="${esc(mediaUrl(media,480))} 480w, ${esc(mediaUrl(media,960))} 960w, ${esc(mediaUrl(media,1600))} 1600w"
    sizes="${esc(sizes)}"
    width="${media.width}" height="${media.height}" alt="${esc(alt)}"
    loading="${eager ? "eager" : "lazy"}" decoding="async">` : "";
  const loadEvent = event => fetchJson(`./data/events/${event.date.slice(0,4)}/${encodeURIComponent(event.id)}.json`);
  const loadEventYear = year => fetchJson(`./data/events/${year}/index.json`);
  const loadAllEventYears = async () => (await Promise.all(data.eventYears.map(item=>loadEventYear(item.year)))).flat();
  const loadBrand = id => fetchJson(`./data/brands/${encodeURIComponent(id)}.json`);
  const eventTrendLinks = event => event.trends?.length
    ? event.trends.map(trend=>`<a href="${esc(trend.url)}" target="_blank" rel="noopener noreferrer">${esc(trend.tag)} ↗</a>`).join("")
    : `<em>${pick("无","Not announced yet")}</em>`;
  const eventCoverCredit = event => `<div class="event-cover-credit"><span>${pick("封面图片来自于","COVER IMAGE FROM")}</span>${event.coverSourceUrl
    ? `<a href="${esc(event.coverSourceUrl)}" target="_blank" rel="noopener noreferrer">${pick("查看来源","View source")} ↗</a>`
    : `<em>${pick("待补充","To be added")}</em>`}</div>`;

  function renderNav(route) {
    nav.innerHTML = categories.map(item => `
      <button class="category-tab ${route === item.id ? "active" : ""}" data-route="${item.id}" type="button" ${route === item.id ? 'aria-current="page"' : ""}>
        <i class="category-icon" aria-hidden="true">${item.icon}</i>
        <span class="category-label"><strong>${esc(pick(item.zh,item.en))}${item.special ? pick(" · 新增"," · NEW") : ""}</strong></span>
      </button>`).join("");
    nav.querySelector(".active")?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }

  function routeFromHash() {
    const route = location.hash.replace(/^#/, "").split("/")[0];
    return categories.some(item => item.id === route) ? route : "artist";
  }

  function header(kicker, titleZh, titleEn, introZh, introEn) {
    const intro = pick(introZh,introEn);
    return `<div class="section-head ${intro ? "" : "no-intro"}"><div><p class="section-kicker">${esc(kicker)}</p><h1>${esc(pick(titleZh,titleEn))}</h1></div>${intro ? `<p>${esc(intro)}</p>` : ""}</div>`;
  }

  function renderArtist() {
    const artist = data.artist;
    app.innerHTML = `<div class="page-shell artist-page">
      <div class="artist-overview">
        <section class="artist-hero" data-stamp="${pick("MIU · 资料馆 · 2001","MIU · ARCHIVE · 2001")}">
          <div class="hero-copy">
            <h1 class="hero-name">Miu<span>Natsha</span></h1>
            <p class="hero-summary">${esc(pick(artist.introZh,artist.introEn))}</p>
            <div class="hero-actions"><a class="button dark" href="#schedule">${pick("查看官方行程与物料","Schedule & materials")} ↗</a></div>
          </div>
          <div class="portrait-card has-image">${responsiveImage(artist.coverMedia,"Miu Natsha","(max-width:640px) 215px, 258px",true)}</div>
        </section>
        <aside class="artist-sidebar" aria-label="${pick("官方账号与基本信息","Official accounts and profile")}">
          <div class="sidebar-title"><span>${pick("官方账号","OFFICIAL CHANNELS")}</span></div>
          <div class="socials">${artist.socials.map(item=>`<a class="social" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(item.label)}</span><strong>${esc(item.handle)} ↗</strong></a>`).join("")}</div>
          <div class="facts-title"><span>${pick("基本信息","PROFILE")}</span></div>
          <div class="facts artist-facts">
            <div class="fact"><span>${pick("生日","Birthday")}</span><strong>2001.11.25</strong></div>
            <div class="fact"><span>${pick("身高","Height")}</span><strong>${artist.height}</strong></div>
            <div class="fact"><span>${pick("血型","Blood")}</span><strong>${artist.blood}</strong></div>
            <div class="fact"><span>MBTI</span><strong>${artist.mbti}</strong></div>
          </div>
        </aside>
      </div>
    </div>`;
  }

  function materialCard(item) {
    const template = document.querySelector("#materialTemplate").content.cloneNode(true);
    const cover = template.querySelector(".material-cover");
    template.querySelector(".cover-kicker").textContent = `${labels[item.type] ? pick(...labels[item.type]) : pick("资料","ARCHIVE")}${item.date ? ` · ${item.date.slice(0,4)}` : ""}`;
    template.querySelector(".cover-mark").textContent = item.type === "video" ? "▶" : item.type === "image" ? pick("图","IMG") : item.type === "text" ? pick("文","TXT") : "↗";
    const coverImage = item.type === "image" && item.media
      ? mediaUrl(item.media,480)
      : item.type === "video" && item.posterMedia
        ? mediaUrl(item.posterMedia,480)
        : item.type === "video" ? item.poster : "";
    if (coverImage) {
      cover.style.backgroundImage = `linear-gradient(0deg,rgba(10,10,14,.38),rgba(10,10,14,.04)),url("${coverImage.replace(/"/g, "%22")}")`;
      cover.style.backgroundSize = "cover";
      cover.style.backgroundPosition = item.posterPosition || "center";
    }
    if (item.src && item.type === "video") {
      const video = document.createElement("video");
      video.src = item.src;
      video.controls = true;
      video.preload = "metadata";
      if (item.poster) video.poster = item.poster;
      video.setAttribute("playsinline", "");
      cover.append(video);
      cover.classList.add("has-video");
    }
    template.querySelector(".type").textContent = pick(labels[item.type]?.[0], labels[item.type]?.[1]);
    template.querySelector("time").textContent = item.date ? formatDate(item.date) : "";
    const heading = template.querySelector("h3");
    const cardTitle = localized(item,"title");
    if (cardTitle) heading.textContent = cardTitle; else heading.remove();
    const cardSummary = localized(item,"summary");
    const description = template.querySelector("p");
    if (cardSummary) description.textContent = cardSummary; else description.remove();
    template.querySelector(".tags").innerHTML = item.tags.map(tag=>`<span>#${esc(tag.replace(/^#/,""))}</span>`).join("");
    let link = template.querySelector("a");
    link.href = item.sourceUrl;
    link.textContent = item.linkZh || item.linkEn
      ? pick(item.linkZh || item.linkEn, item.linkEn || item.linkZh)
      : pick("查看来源 ↗", "Open source ↗");
    const watchLinks = item.watchLinks || (item.watchUrl ? [{
      url: item.watchUrl,
      labelZh: item.watchLabelZh || "在 YouTube 观看视频 ↗",
      labelEn: item.watchLabelEn || "Watch on YouTube ↗"
    }] : []);
    for (const extra of watchLinks) {
      const watchLink = link.cloneNode(false);
      watchLink.href = extra.url;
      watchLink.textContent = pick(extra.labelZh || "在 YouTube 观看视频 ↗", extra.labelEn || "Watch on YouTube ↗");
      watchLink.style.display = "block";
      watchLink.style.marginTop = "12px";
      link.after(watchLink);
      link = watchLink;
    }
    return template;
  }

  const brandSlug = partner => partner.id || String(partner.en || partner.zh).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  function renderBrands() {
    const partners = data.brandPartners || [];
    const directory = list => `<div class="brand-directory">${list.map(partner=>{
      const promotion = partner.group === "promotion";
      const role = promotion ? "" : (pick(partner.roleZh,partner.roleEn) || pick("合作品牌","Brand partner"));
      const note = promotion ? "" : (pick(partner.positioningZh,partner.positioningEn) || pick("图片、视频与品牌资料将整理在这里。","Photos, videos and brand materials will be organized here."));
      return `<a class="brand-directory-card" href="#brands/${esc(brandSlug(partner))}">
        <div class="brand-directory-cover ${partner.coverMedia ? "has-image" : ""}">${partner.coverMedia ? responsiveImage(partner.coverMedia,brandName(partner),"(max-width:640px) 100vw, 33vw") : `<span>${pick("品牌封面","BRAND COVER")}</span>`}</div>
        <div class="brand-directory-body">
          <div class="brand-directory-top">${role ? `<span>${esc(role)}</span>` : ""}<small>${partner.materialCount || 0} ${pick("份物料","items")}</small></div>
          <h2>${esc(brandName(partner))}</h2>
          ${note ? `<p>${esc(note)}</p>` : ""}
          <div class="brand-directory-foot"><span>${pick("查看品牌资料","View brand archive")}</span>${!promotion && partner.since ? `<time>${esc(partner.since.replaceAll("-","."))}</time>` : ""}</div>
        </div>
      </a>`;
    }).join("")}</div>`;
    const promotions = partners.filter(partner => partner.group === "promotion");
    app.innerHTML = `<div class="page-shell brands-index-page">
      ${header(pick("品牌档案","BRAND ARCHIVE"),"品牌合作","Brands","按品牌查看 Miu 的合作身份、官方账号与公开物料。","Browse Miu's brand roles, official accounts and public media.")}
      ${directory(partners.filter(partner => partner.group !== "promotion"))}
      ${promotions.length ? `<div class="brand-material-head"><div><span>${pick("推广内容","PROMOTION")}</span><h2>${pick("推广","Promotion")}</h2></div></div>${directory(promotions)}` : ""}
    </div>`;
  }

  function brandRecord(item) {
    const linkLabel = item.linkZh || item.linkEn ? pick(item.linkZh || item.linkEn,item.linkEn || item.linkZh) : pick("查看原始来源","Open source");
    return `<article class="brand-record">
      ${item.date ? `<time>${esc(formatDate(item.date))}</time>` : ""}
      <div class="brand-record-copy"><span>${esc(labels[item.type] ? pick(...labels[item.type]) : item.type)}</span><h3>${esc(localized(item,"title"))}</h3><p>${esc(localized(item,"summary"))}</p>${item.tags?.length ? `<div class="tags">${item.tags.map(tag=>`<span>#${esc(tag.replace(/^#/,""))}</span>`).join("")}</div>` : ""}</div>
      <a href="${esc(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(linkLabel)}</a>
    </article>`;
  }

  function renderBrandDetail(partner, brandItems) {
    const items = [...brandItems].sort((a,b)=>b.date.localeCompare(a.date));
    const promotion = partner.group === "promotion";
    const role = pick(partner.roleZh,partner.roleEn) || pick("合作品牌","Brand partner");
    const positioning = pick(partner.positioningZh,partner.positioningEn);
    const typeFilters = [["",pick("全部","All")],["image",pick("图片","Photos")],["video",pick("视频","Videos")],["link",pick("链接与资料","Links & notes")]];
    app.innerHTML = `<div class="page-shell brand-detail-page">
      <a class="brand-back" href="#brands">${pick("返回品牌合作","Back to brands")}</a>
      <section class="brand-detail-hero">
        <div class="brand-detail-copy"><span>${pick(promotion ? "品牌推广" : "品牌合作", promotion ? "BRAND PROMOTION" : "BRAND PARTNER")}</span><div class="brand-detail-title"><h1>${esc(brandName(partner))}</h1>${promotion ? "" : `<b>${esc(role)}</b>`}</div>${!promotion && partner.slogan ? `<p class="brand-detail-slogan">${esc(partner.slogan)}</p>` : ""}${!promotion && positioning ? `<p class="brand-detail-positioning">${esc(positioning)}</p>` : ""}</div>
        <aside class="brand-detail-meta">
          ${!promotion && partner.since ? `<div><span>${pick("合作开始","Since")}</span><strong>${esc(partner.since.replaceAll("-","."))}</strong></div>` : ""}
          <div><span>${pick("收录物料","Materials")}</span><strong>${items.length}</strong></div>
          ${promotion ? "" : (partner.officialUrl ? `<a href="${esc(partner.officialUrl)}" target="_blank" rel="noopener noreferrer"><span>${pick("品牌官方账号","Official account")}</span><strong>${pick("前往查看","Open account")}</strong></a>` : `<div><span>${pick("品牌官方账号","Official account")}</span><strong>${pick("待补充","To be added")}</strong></div>`)}
        </aside>
      </section>
      <div class="brand-material-head"><div><span>${pick("品牌物料","MATERIALS")}</span><h2>${pick("图片、视频与相关资料","Photos, videos and related media")}</h2></div></div>
      <div class="brand-material-tabs" role="tablist">${typeFilters.map(([value,label],index)=>`<button type="button" data-brand-type="${value}" class="${index===0?"active":""}">${label}<span>${value ? items.filter(item=>value==="link" ? ["link","text"].includes(item.type) : item.type===value).length : items.length}</span></button>`).join("")}</div>
      <div class="brand-detail-materials" id="brandDetailMaterials"></div>
    </div>`;
    const content = document.querySelector("#brandDetailMaterials");
    const draw = type => {
      const filtered = items.filter(item=>!type || (type==="link" ? ["link","text"].includes(item.type) : item.type===type));
      content.innerHTML = "";
      if (!filtered.length) {
        content.innerHTML = `<div class="brand-detail-empty"><strong>${pick("暂时没有这类物料","No materials in this category yet")}</strong><p>${pick("后续添加的内容会自动显示在这里。","New entries will appear here automatically.")}</p></div>`;
        return;
      }
      const imageItems = filtered.filter(item=>item.type==="image");
      const videoItems = filtered.filter(item=>item.type==="video");
      const records = filtered.filter(item=>!["image","video"].includes(item.type));
      if (imageItems.length) {
        const groups = new Map();
        imageItems.forEach(item=>{
          const key = item.sourceUrl || item.id;
          if (!groups.has(key)) groups.set(key, { sourceUrl:item.sourceUrl, items:[] });
          groups.get(key).items.push(item);
        });
        const galleryList = document.createElement("div");
        galleryList.className = "brand-gallery-list";
        galleryList.innerHTML = [...groups.values()].map(group=>{
          const first = group.items[0];
          const count = group.items.length;
          const title = pick(first.sourceTitleZh,first.sourceTitleEn) || localized(first,"title");
          const summary = pick(first.sourceSummaryZh,first.sourceSummaryEn) || localized(first,"summary");
          return `<section class="brand-gallery brand-gallery--${Math.min(count,4)}">
            <div class="brand-gallery-head"><div><span>${count===1 ? pick("单张图片","PHOTO") : `${pick("图片合集","PHOTO SET")} · ${count} ${pick("张","PHOTOS")}`}</span>${title ? `<strong>${esc(title)}</strong>` : ""}${summary ? `<p>${esc(summary)}</p>` : ""}</div>${group.sourceUrl && !first.hideSource ? `<a href="${esc(group.sourceUrl)}" target="_blank" rel="noopener noreferrer">${pick("查看图片来源","View image source")}</a>` : ""}</div>
            <div class="brand-gallery-grid">${group.items.map(item=>`<a class="brand-gallery-item ${item.orientation==="landscape" ? "is-landscape" : ""}" href="${esc(mediaUrl(item.media,1600) || item.sourceUrl)}" target="_blank" rel="noopener noreferrer">${responsiveImage(item.media,localized(item,"title"),"(max-width:640px) 100vw, 33vw")}</a>`).join("")}</div>
          </section>`;
        }).join("");
        content.append(galleryList);
      }
      if (videoItems.length) {
        const visualGrid = document.createElement("div");
        visualGrid.className = "material-grid brand-visual-grid";
        videoItems.forEach(item=>visualGrid.append(materialCard(item)));
        content.append(visualGrid);
      }
      if (records.length) {
        const list = document.createElement("div");
        list.className = "brand-record-list";
        list.innerHTML = records.map(brandRecord).join("");
        content.append(list);
      }
    };
    document.querySelectorAll("[data-brand-type]").forEach(button=>button.addEventListener("click",()=>{
      document.querySelectorAll("[data-brand-type]").forEach(item=>item.classList.toggle("active",item===button));
      draw(button.dataset.brandType);
    }));
    draw("");
  }

  function renderWorks() {
    const works = data.screenWorks || [];
    const selectedId = decodeURIComponent(location.hash.replace(/^#works\/?/, ""));
    const selectedWork = works.find(work=>work.id===selectedId);
    if (selectedWork) {
      renderWorkDetail(selectedWork);
      return;
    }
    app.innerHTML = `<div class="page-shell works-page">
      ${header(pick("影视档案","SCREEN ARCHIVE"),"影视作品","Works","收录 Miu 的角色、剧情介绍与官方观看入口。","Miu's roles, synopses and official viewing links.")}
      <div class="work-showcase">${works.map(work=>`<article class="work-card">
        <div class="work-poster">${work.posterMedia ? responsiveImage(work.posterMedia,localized(work,"title")) : work.poster ? `<img src="${esc(work.poster)}" alt="${esc(localized(work,"title"))}" loading="lazy" referrerpolicy="no-referrer">` : ""}<time>${esc(work.premiere || work.year)}</time></div>
        <div class="work-copy">
          <div class="work-topline"><span>${esc(pick(work.statusZh,work.statusEn))}</span><small>${esc(pick(work.platformZh || work.platform,work.platformEn || work.platform))}</small></div>
          <h2>${esc(localized(work,"title"))}</h2>
          <p class="work-role"><span>${pick("Miu 饰演","Miu as")}</span><strong>${esc(pick(work.roleZh,work.roleEn))}</strong></p>
          <p class="work-summary">${esc(localized(work,"summary"))}</p>
          <div class="work-tags">${(work.tags || []).map(tag=>`<span>#${esc(tag)}</span>`).join("")}</div>
          ${work.materials?.length ? `<div class="work-actions"><a class="primary" href="#works/${esc(work.id)}">${pick("进入物料详情","Open materials")} · ${work.materials.length}</a></div>` : ""}
        </div>
      </article>`).join("")}
      </div></div>`;
  }

  function renderWorkDetail(work) {
    const items = work.materials || [];
    const collections = [["",pick("全部物料","All materials")],["stills",pick("剧照合集","Film stills")],["posters",pick("海报合集","Posters")],["trailers",pick("预告合集","Trailers")],["promotion",pick("宣传合集","Promotion")]];
    app.innerHTML = `<div class="page-shell work-detail-page">
      <a class="brand-back" href="#works">← ${pick("返回影视作品","Back to works")}</a>
      ${header(pick("电影物料","FILM MATERIALS"),work.titleZh,work.titleEn,work.summaryZh,work.summaryEn)}
      <div class="work-actions">${work.sourceUrl ? `<a href="${esc(work.sourceUrl)}" target="_blank" rel="noopener noreferrer">${pick("查看官方介绍","Official introduction")}</a>` : ""}${work.trailerUrl ? `<a class="primary" href="${esc(work.trailerUrl)}" target="_blank" rel="noopener noreferrer">${pick(work.trailerLabelZh || "观看官方预告",work.trailerLabelEn || "Official trailer")}</a>` : ""}${work.watchUrl ? `<a href="${esc(work.watchUrl)}" target="_blank" rel="noopener noreferrer">${pick(work.watchLabelZh || "前往 CH3 Plus",work.watchLabelEn || "Watch on CH3 Plus")}</a>` : ""}</div>
      <div class="brand-material-tabs" role="group" aria-label="${pick("物料合集","Material collections")}">${collections.map(([collection,label])=>`<button type="button" data-work-collection="${collection}" aria-pressed="${!collection}" class="${collection ? "" : "active"}">${label}<span>${items.filter(item=>!collection || item.collection===collection).length}</span></button>`).join("")}</div>
      <div id="workMaterials"></div></div>`;
    const container = document.querySelector("#workMaterials");
    const episodeKeys = [...new Set(items.filter(item=>item.collection==="stills" && item.episode).map(item=>item.episode))].sort();
    const epKey = item => item.episode || "__none__";
    const epLabel = key => key === "__none__" ? pick("未标注集数","Other stills") : key;
    let activeEpisode = null;
    let currentCollection = "";
    const appendItems = (target, filtered) => {
      target.innerHTML = "";
      const images = filtered.filter(item=>item.type==="image" && item.media);
      if (images.length) {
        const gallery = document.createElement("div");
        gallery.className = "work-photo-grid";
        const batches = new Map();
        images.forEach(item=>{
          const key = `${item.collection || ""}:${item.sourceUrl || item.id}`;
          if (!batches.has(key)) batches.set(key,[]);
          batches.get(key).push(item);
        });
        gallery.innerHTML = [...batches.values()].map(batch=>{
          const first = batch[0];
          const sourceName = pick(first.sourceNameZh,first.sourceNameEn) || "13Studio (X @13StudioTH)";
          const wide = batch.some(item=>item.media && item.media.width > item.media.height);
          const size = batch.length===1 ? " is-single" : batch.length===2 ? " is-pair" : "";
          const mixedSplit = first.sourceUrl === "https://x.com/LenaMiu_CH3/status/2111404352145633301";
          const batchLabel = first.collection==="stills" ? pick("剧照合集","FILM STILLS") : first.collection==="posters" ? pick("海报合集","POSTERS") : pick("宣传合集","PROMOTION");
          const imageLinks = mixedSplit
            ? [[true],[false]].map(([landscape])=>{
                const group = batch.filter(item=>(item.media.width > item.media.height)===landscape);
                return group.length ? `<div class="work-batch-orient">${group.map(item=>`<a href="${esc(mediaUrl(item.media,1600))}" target="_blank" rel="noopener noreferrer">${responsiveImage(item.media,localized(item,"title"),"(max-width:640px) 100vw, 50vw")}</a>`).join("")}</div>` : "";
              }).join("")
            : batch.map(item=>`<a href="${esc(mediaUrl(item.media,1600))}" target="_blank" rel="noopener noreferrer">${responsiveImage(item.media,localized(item,"title"),"(max-width:640px) 100vw, 50vw")}</a>`).join("");
          return `<article class="work-batch-card${size}${wide ? " is-wide" : ""}${mixedSplit ? " is-mixed-split" : ""}">
            <div class="work-batch-head"><span>${batchLabel}${first.episode ? ` · ${esc(first.episode)}` : ""}</span><small>${batch.length} ${pick("张图片","photos")}</small></div>
            <div class="work-batch-images">${imageLinks}</div>
            <div class="work-batch-copy">${localized(first,"title") ? `<h3>${esc(localized(first,"title"))}</h3>` : ""}${localized(first,"summary") ? `<p>${esc(localized(first,"summary"))}</p>` : ""}<a href="${esc(first.sourceUrl)}" target="_blank" rel="noopener noreferrer">${pick("图片来源：","Image source: ")}${esc(sourceName)} ↗</a></div>
          </article>`;
        }).join("");
        target.append(gallery);
      }
      const videos = filtered.filter(item=>item.type!=="image" || !item.media);
      if (videos.length) {
        const grid = document.createElement("div");
        grid.className = "material-grid";
        videos.forEach(item=>grid.append(materialCard(item)));
        target.append(grid);
      }
      if (!filtered.length) target.innerHTML = `<p class="empty">${pick("这个合集暂时没有物料。","No materials in this collection yet.")}</p>`;
    };
    const episodeBar = stillsItems => {
      const keys = [...episodeKeys, ...(stillsItems.some(item=>!item.episode) ? ["__none__"] : [])];
      return `<div class="brand-material-tabs work-episode-tabs" role="group" aria-label="${pick("按集数筛选剧照","Filter stills by episode")}">
        <button type="button" data-work-episode="" aria-pressed="${activeEpisode===null}" class="${activeEpisode===null ? "active" : ""}">${pick("全部集数","All episodes")}<span>${stillsItems.length}</span></button>
        ${keys.map(key=>`<button type="button" data-work-episode="${esc(key)}" aria-pressed="${activeEpisode===key}" class="${activeEpisode===key ? "active" : ""}">${esc(epLabel(key))}<span>${stillsItems.filter(item=>epKey(item)===key).length}</span></button>`).join("")}
      </div>`;
    };
    const appendStills = (target, stillsItems) => {
      if (!episodeKeys.length || !stillsItems.some(item=>item.episode)) {
        appendItems(target, stillsItems);
        return;
      }
      target.insertAdjacentHTML("beforeend", episodeBar(stillsItems));
      const body = document.createElement("div");
      if (activeEpisode !== null) {
        appendItems(body, stillsItems.filter(item=>epKey(item)===activeEpisode));
        target.append(body);
        return;
      }
      const keys = [...episodeKeys, ...(stillsItems.some(item=>!item.episode) ? ["__none__"] : [])];
      keys.forEach(key=>{
        const subset = stillsItems.filter(item=>epKey(item)===key);
        if (!subset.length) return;
        const head = document.createElement("div");
        head.className = "work-episode-head";
        head.innerHTML = `<span>${esc(epLabel(key))}</span><small>${subset.length} ${pick("项","items")}</small>`;
        const group = document.createElement("div");
        appendItems(group, subset);
        target.append(head, group);
      });
    };
    const draw = collection => {
      currentCollection = collection;
      container.innerHTML = "";
      if (collection === "stills") {
        appendStills(container, items.filter(item=>item.collection==="stills"));
        return;
      }
      if (collection) {
        appendItems(container, items.filter(item=>item.collection===collection));
        return;
      }
      collections.slice(1).forEach(([key,label])=>{
        const groupItems = items.filter(item=>(item.collection || "promotion")===key);
        if (!groupItems.length) return;
        const section = document.createElement("section");
        section.className = "work-group";
        section.innerHTML = `<div class="work-group-head"><span>${esc(label)}</span><small>${groupItems.length} ${pick("项","items")}</small></div>`;
        const body = document.createElement("div");
        if (key === "stills") appendStills(body, groupItems);
        else appendItems(body, groupItems);
        section.append(body);
        container.append(section);
      });
    };
    document.querySelectorAll("[data-work-collection]").forEach(button=>button.addEventListener("click",()=>{
      document.querySelectorAll("[data-work-collection]").forEach(item=>{
        item.classList.toggle("active",item===button);
        item.setAttribute("aria-pressed",String(item===button));
      });
      draw(button.dataset.workCollection);
    }));
    container.addEventListener("click", event=>{
      const button = event.target.closest("[data-work-episode]");
      if (!button) return;
      activeEpisode = button.dataset.workEpisode === "" ? null : button.dataset.workEpisode;
      draw(currentCollection);
    });
    draw("");
  }

  function renderMagazines() {
    const issues = [...(data.magazineIssues || [])].sort((a,b)=>`${b.year}-${String(b.month).padStart(2,"0")}`.localeCompare(`${a.year}-${String(a.month).padStart(2,"0")}`));
    app.innerHTML = `<div class="page-shell magazine-page">
      ${header(pick("资料分类","ARCHIVE CATEGORY"),"时尚杂志","Magazines","杂志封面、内页与刊载内容，按年、月、刊期整理。","Magazine covers, spreads and features, organized by year, month and issue.")}
      <div class="brand-directory">${issues.map(issue=>`
        <a class="brand-directory-card" href="#magazines/${esc(issue.id)}">
          <div class="brand-directory-cover ${issue.coverMedia ? "has-image" : ""}">${issue.coverMedia ? responsiveImage(issue.coverMedia,pick(issue.magazineZh,issue.magazineEn),"(max-width:640px) 100vw, 33vw") : `<span>${pick("杂志封面","COVER")}</span>`}</div>
          <div class="brand-directory-body">
            <div class="brand-directory-top"><span>${esc(pick(issue.magazineZh,issue.magazineEn))}</span><small>${issue.materialCount || 0} ${pick("份物料","items")}</small></div>
            <h2>${esc(pick(issue.labelZh,issue.labelEn))}</h2>
            <div class="brand-directory-foot"><span>${pick("查看这一期","View issue")}</span></div>
          </div>
        </a>`).join("")}</div>
    </div>`;
  }

  function renderMagazineDetail(issue) {
    const items = issue.materials || [];
    app.innerHTML = `<div class="page-shell magazine-detail-page">
      <a class="brand-back" href="#magazines">${pick("返回时尚杂志","Back to magazines")}</a>
      <section class="brand-detail-hero">
        <div class="brand-detail-copy"><span>${esc(pick(issue.magazineZh,issue.magazineEn))}</span><div class="brand-detail-title"><h1>${esc(pick(issue.labelZh,issue.labelEn))}</h1></div></div>
        <aside class="brand-detail-meta">
          <div><span>${pick("收录物料","Materials")}</span><strong>${items.length}</strong></div>
          ${issue.coverSourceUrl ? `<a href="${esc(issue.coverSourceUrl)}" target="_blank" rel="noopener noreferrer"><span>${pick("封面来源","Cover source")}</span><strong>${pick("查看来源","View source")} ↗</strong></a>` : ""}
        </aside>
      </section>
      <div class="brand-material-head"><div><span>${pick("本期封面","COVER")}</span><h2>${pick("封面与来源","Cover & source")}</h2></div></div>
      <div class="brand-directory"><div class="brand-directory-card">
        <div class="brand-directory-cover ${issue.coverMedia ? "has-image" : ""}">${issue.coverMedia ? responsiveImage(issue.coverMedia,pick(issue.magazineZh,issue.magazineEn),"(max-width:640px) 100vw, 33vw") : `<span>${pick("杂志封面","COVER")}</span>`}</div>
        <div class="brand-directory-body">
          <div class="brand-directory-top"><span>${esc(pick(issue.magazineZh,issue.magazineEn))}</span></div>
          <h2>${esc(pick(issue.labelZh,issue.labelEn))}</h2>
          ${issue.tags?.length ? `<div class="tags">${issue.tags.map(tag=>`<span>#${esc(tag.replace(/^#/,""))}</span>`).join("")}</div>` : ""}
          <div class="brand-directory-foot"><span>${pick("查看封面来源","View cover source")}</span>${issue.coverSourceUrl ? `<a href="${esc(issue.coverSourceUrl)}" target="_blank" rel="noopener noreferrer">↗</a>` : ""}</div>
        </div>
      </div></div>
      <div class="brand-material-head"><div><span>${pick("本期物料","MATERIALS")}</span><h2>${pick("图片与相关内容","Photos and related media")}</h2></div></div>
      <div class="brand-gallery-list" id="issueMaterials"></div>
    </div>`;
    const container = document.querySelector("#issueMaterials");
    const groups = new Map();
    items.forEach(item=>{
      const key = item.sourceUrl || item.id;
      if (!groups.has(key)) groups.set(key, { sourceUrl:item.sourceUrl, items:[] });
      groups.get(key).items.push(item);
    });
    container.innerHTML = [...groups.values()].map(group=>{
      const count = group.items.length;
      const title = localized(group.items[0],"title");
      return `<section class="brand-gallery brand-gallery--${Math.min(count,4)}">
        <div class="brand-gallery-head"><div><span>${count===1 ? pick("单张图片","PHOTO") : `${pick("图片合集","PHOTO SET")} · ${count} ${pick("张","PHOTOS")}`}</span>${title ? `<strong>${esc(title)}</strong>` : ""}</div>${group.sourceUrl ? `<a href="${esc(group.sourceUrl)}" target="_blank" rel="noopener noreferrer">${pick("查看图片来源","View image source")}</a>` : ""}</div>
        <div class="brand-gallery-grid">${group.items.map(item=>`<a class="brand-gallery-item ${item.orientation==="landscape" ? "is-landscape" : ""}" href="${esc(mediaUrl(item.media,1600) || item.sourceUrl)}" target="_blank" rel="noopener noreferrer">${responsiveImage(item.media,localized(item,"title"),"(max-width:640px) 100vw, 33vw")}</a>`).join("")}</div>
      </section>`;
    }).join("") || `<div class="empty">${pick("这一期的其他图片会整理在这里。","Other images from this issue will appear here.")}</div>`;
  }

  function collectionPage(route) {
    const category = categories.find(item=>item.id===route);
    const descriptions = {
      works:["影视作品、角色信息、官方预告与观看入口。","Screen works, roles, official trailers and viewing links."],
      shows:["节目、综艺、直播和公开访谈的观看记录。","Shows, variety programs, livestreams and public interviews."]
    };
    const showGroups = [
      { key: "vlog", kickerZh: "VLOG", kickerEn: "VLOG", titleZh: "Vlog", titleEn: "Vlogs" },
      { key: "program", kickerZh: "节目", kickerEn: "PROGRAM", titleZh: "节目", titleEn: "Programs" }
    ];
    const publishDate = item => item.sortDate || item.date || "";
    const byDateDesc = (a,b) => publishDate(b).localeCompare(publishDate(a));
    const items = data.materials.filter(item=>item.category===route).sort(byDateDesc);
    app.innerHTML = `<div class="page-shell">${header(pick("资料分类","ARCHIVE CATEGORY"),category.zh,category.en,...descriptions[route])}
      <div class="toolbar"><label><span>⌕</span><input id="localSearch" type="search" placeholder="${pick("搜索当前栏目…","Search this category…")}"></label><select id="typeFilter"><option value="">${pick("全部形式","All formats")}</option><option value="image">${pick("图片","Photos")}</option><option value="video">${pick("视频","Videos")}</option><option value="text">${pick("文字","Text")}</option><option value="link">${pick("链接","Links")}</option></select><select id="yearFilter"><option value="">${pick("全部年份","All years")}</option>${[...new Set(items.map(item=>item.date.slice(0,4)))].map(y=>`<option>${y}</option>`).join("")}</select></div>
      <div id="materialGrid"></div>
    </div>`;
    const grid = document.querySelector("#materialGrid");
    const emptyText = `<div class="empty">${pick("这个栏目还没有符合条件的物料。可在 content/ 对应页面中添加。","No matching entries yet. Add one in the corresponding content/ file.")}</div>`;
    const cardGrid = () => {
      const row = document.createElement("div");
      row.className = "material-grid";
      return row;
    };
    const draw = () => {
      const query = document.querySelector("#localSearch").value.trim().toLowerCase();
      const type = document.querySelector("#typeFilter").value;
      const year = document.querySelector("#yearFilter").value;
      const filtered = items.filter(item => (!type || item.type===type) && (!year || item.date.startsWith(year)) && (!query || [localized(item,"title"),localized(item,"summary"),...item.tags].join(" ").toLowerCase().includes(query)));
      grid.innerHTML = "";
      if (!filtered.length) { grid.innerHTML = emptyText; return; }
      const appendGroup = (group, groupItems, first) => {
        const head = document.createElement("div");
        head.className = "brand-material-head";
        if (first) head.style.marginTop = "0";
        head.innerHTML = `<div><span>${pick(group.kickerZh,group.kickerEn)}</span><h2>${pick(group.titleZh,group.titleEn)}</h2></div>`;
        grid.append(head);
        const row = cardGrid();
        groupItems.forEach(item=>row.append(materialCard(item)));
        grid.append(row);
      };
      if (route === "shows") {
        let first = true;
        const known = new Set(showGroups.map(group=>group.key));
        for (const group of showGroups) {
          const groupItems = filtered.filter(item=>item.showGroup===group.key);
          if (!groupItems.length) continue;
          appendGroup(group, groupItems, first);
          first = false;
        }
        const rest = filtered.filter(item=>!known.has(item.showGroup));
        if (rest.length) appendGroup({ kickerZh: "其他", kickerEn: "OTHER", titleZh: "其他", titleEn: "Other" }, rest, first);
      } else {
        const row = cardGrid();
        filtered.forEach(item=>row.append(materialCard(item)));
        grid.append(row);
      }
    };
    document.querySelector("#localSearch").addEventListener("input",draw);
    document.querySelector("#typeFilter").addEventListener("change",draw);
    document.querySelector("#yearFilter").addEventListener("change",draw);
    draw();
  }

  async function renderSchedule() {
    selectedEvent = location.hash.replace(/^#schedule\/?/, "") || null;
    const selectedRef = data.eventRefs.find(item=>item.id===selectedEvent);
    if (selectedRef) {
      const yearEvents = await loadEventYear(selectedRef.date.slice(0,4));
      const event = yearEvents.find(item=>item.id===selectedEvent);
      if (event) { await renderEventPage(event); return; }
    }
    const years = data.eventYears.map(item=>item.year);
    const initialYear = years[0] || "";
    let events = initialYear ? await loadEventYear(initialYear) : [];
    app.innerHTML = `<div class="page-shell">${header(pick("历史记录","PAST SCHEDULE"),"官方公开行程","Schedule","","")}
      <div class="schedule-filter history-filter" aria-label="${pick("按时间筛选行程","Filter schedule by time")}">
        <label><span>${pick("年份","Year")}</span><select id="scheduleYear"><option value="">${pick("全部年份","All years")}</option>${years.map((year,index)=>`<option value="${year}" ${index===0?"selected":""}>${year}</option>`).join("")}</select></label>
        <label><span>${pick("月份","Month")}</span><select id="scheduleMonth"><option value="">${pick("全部月份","All months")}</option>${Array.from({length:12},(_,index)=>`<option value="${String(index+1).padStart(2,"0")}">${pick(`${index+1}月`,new Intl.DateTimeFormat("en",{month:"long"}).format(new Date(2026,index,1)))}</option>`).join("")}</select></label>
        <button id="scheduleReset" type="button">${pick("重置筛选","Reset")}</button>
      </div>
      <p class="schedule-result" id="scheduleResult"></p>
      <div class="event-grid" id="eventGrid"></div>
    </div>`;
    const grid = document.querySelector("#eventGrid");
    const draw = async (reloadYear = false) => {
      const year = document.querySelector("#scheduleYear").value;
      const month = document.querySelector("#scheduleMonth").value;
      if (reloadYear) {
        grid.innerHTML = `<div class="empty">${pick("正在加载该年份…","Loading this year…")}</div>`;
        events = year ? await loadEventYear(year) : await loadAllEventYears();
      }
      const filtered = events.filter(item => item.status==="completed" && (!month || item.date.slice(5,7)===month)).sort((a,b)=>b.date.localeCompare(a.date));
      document.querySelector("#scheduleResult").textContent = pick(`显示 ${filtered.length} 条行程`,`Showing ${filtered.length} events`);
      grid.innerHTML = filtered.length ? filtered.map(item=>`<article class="event-card ${item.status}">
        <div class="event-meta"><div class="event-photo-frame"><div class="event-photo ${item.coverMedia ? "has-image" : ""}">${item.coverMedia ? responsiveImage(item.coverMedia,localized(item,"title"),"120px") : `<span>${pick("活动照片","EVENT PHOTO")}</span>`}</div></div>${eventCoverCredit(item)}</div>
        <div class="event-copy"><time class="event-card-date">${formatDate(item.date)}</time><h2>${esc(localized(item,"title"))}</h2>${eventLocation(item) ? `<p>${eventLocation(item)}</p>` : ""}<div class="event-trends"><span>${pick("刷趋话题","TREND TAG")}</span>${eventTrendLinks(item)}</div></div>
        <a class="event-action" href="#schedule/${esc(item.id)}">${pick("进入物料页","Open materials page")} ↗</a>
      </article>`).join("") : `<div class="empty">${pick("没有符合当前时间条件的行程。","No events match the selected time filters.")}</div>`;
    };
    document.querySelector("#scheduleYear").addEventListener("change",()=>draw(true).catch(showLoadError));
    document.querySelector("#scheduleMonth").addEventListener("change",()=>draw().catch(showLoadError));
    document.querySelector("#scheduleReset").addEventListener("click",async()=>{
      ["scheduleYear","scheduleMonth"].forEach(id=>{ document.querySelector(`#${id}`).value=""; });
      await draw(true);
    });
    await draw();
  }

  async function renderEventPage(event) {
    app.innerHTML = `<div class="page-shell"><div class="empty">${pick("正在加载活动资料…","Loading event archive…")}</div></div>`;
    const detail = await loadEvent(event);
    const items = detail.materials;
    const returnRoute = event.status === "upcoming" ? "upcoming" : "schedule";
    const returnLabel = event.status === "upcoming" ? pick("返回未来行程","Back to coming up") : pick("返回官方行程","Back to schedule");
    const filters = [
      ["",pick("全部物料","All")],
      ["image",pick("图片","Photos")],
      ["video",pick("视频","Videos")],
      ["text",pick("文字","Text")],
      ["link",pick("链接","Links")]
    ];
    app.innerHTML = `<div class="page-shell event-page">
      <a class="event-page-back" href="#${returnRoute}">← ${returnLabel}</a>
      <section class="event-page-hero">
        <div><p class="section-kicker">${esc(formatDate(event.date))}${hasLocation(event.city) ? ` · ${esc(event.city)}` : ""}</p><h1>${esc(localized(event,"title"))}</h1>${hasLocation(event.venue) ? `<p>${esc(event.venue)}</p>` : ""}</div>
        <div class="event-page-side"><span class="event-status">${pick(labels[event.status][0],labels[event.status][1])}</span><div class="event-trends"><span>${pick("刷趋话题","TREND TAG")}</span>${eventTrendLinks(event)}</div>${eventCoverCredit(event)}</div>
      </section>
      <section class="event-materials">
        <div class="event-materials-head"><div><p class="section-kicker">${pick("行程资料夹","EVENT ARCHIVE")}</p><h2>${pick("图片、视频与相关物料","Photos, videos and related materials")}</h2></div><strong>${items.length}</strong></div>
        <div class="event-material-tabs" role="group" aria-label="${pick("筛选物料形式","Filter material type")}">${filters.map(([value,label],index)=>`<button type="button" data-material-filter="${value}" class="${index===0?"active":""}">${esc(label)} <span>${value ? items.filter(item=>item.type===value).length : items.length}</span></button>`).join("")}</div>
        <div class="material-grid" id="eventMaterials"></div>
      </section>
    </div>`;
    const grid = document.querySelector("#eventMaterials");
    const pageSize = matchMedia("(max-width:640px)").matches ? 12 : 24;
    let activeType = "";
    let visibleCount = pageSize;
    const draw = () => {
      const type = activeType;
      const filtered = items.filter(item=>!type || item.type===type);
      const visible = filtered.slice(0,visibleCount);
      grid.innerHTML = "";
      const imageItems = visible.filter(item=>item.type==="image");
      const otherItems = visible.filter(item=>item.type!=="image");
      if (imageItems.length) {
        const groups = new Map();
        imageItems.forEach(item=>{
          const key = item.sourceUrl || item.id;
          if (!groups.has(key)) groups.set(key, { sourceUrl:item.sourceUrl, items:[] });
          groups.get(key).items.push(item);
        });
        const galleryList = document.createElement("div");
        galleryList.className = "brand-gallery-list event-gallery-list";
        galleryList.innerHTML = [...groups.values()].map(group=>{
          const first = group.items[0];
          const count = group.items.length;
          const title = pick(first.sourceTitleZh,first.sourceTitleEn) || localized(first,"title");
          const summary = pick(first.sourceSummaryZh,first.sourceSummaryEn) || localized(first,"summary");
          const creditLabel = first.linkZh || first.linkEn
            ? pick(first.linkZh || first.linkEn, first.linkEn || first.linkZh)
            : pick("查看图片来源","View image source");
          return `<section class="brand-gallery brand-gallery--${Math.min(count,4)}">
            <div class="brand-gallery-head"><div><span>${count===1 ? pick("单张图片","PHOTO") : `${pick("图片合集","PHOTO SET")} · ${count} ${pick("张","PHOTOS")}`}</span>${title ? `<strong>${esc(title)}</strong>` : ""}${summary ? `<p>${esc(summary)}</p>` : ""}</div>${group.sourceUrl && !first.hideSource ? `<a href="${esc(group.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(creditLabel)}</a>` : ""}</div>
            <div class="brand-gallery-grid">${group.items.map(item=>`<a class="brand-gallery-item ${item.orientation==="landscape" ? "is-landscape" : ""}" href="${esc(mediaUrl(item.media,1600) || item.sourceUrl)}" target="_blank" rel="noopener noreferrer">${responsiveImage(item.media,localized(item,"title"),"(max-width:640px) 100vw, 33vw")}</a>`).join("")}</div>
          </section>`;
        }).join("");
        grid.append(galleryList);
      }
      otherItems.forEach(item=>grid.append(materialCard(item)));
      if (!filtered.length) grid.innerHTML = `<div class="empty">${pick("这个行程暂时还没有添加此类物料。","No materials of this type have been added yet.")}</div>`;
      else if (visibleCount < filtered.length) {
        const more = document.createElement("button");
        more.className = "load-more";
        more.type = "button";
        more.textContent = pick(`加载更多（剩余 ${filtered.length-visibleCount}）`,`Load more (${filtered.length-visibleCount} remaining)`);
        more.addEventListener("click",()=>{ visibleCount += pageSize; draw(); });
        grid.append(more);
      }
    };
    document.querySelectorAll("[data-material-filter]").forEach(button=>button.addEventListener("click",()=>{
      document.querySelectorAll("[data-material-filter]").forEach(item=>item.classList.remove("active"));
      button.classList.add("active");
      activeType = button.dataset.materialFilter;
      visibleCount = pageSize;
      draw();
    }));
    draw();
  }

  async function renderUpcoming() {
    selectedEvent = location.hash.replace(/^#upcoming\/?/, "") || null;
    const allEvents = await loadAllEventYears();
    const selected = allEvents.find(item=>item.id===selectedEvent && item.status==="upcoming");
    if (selected) { await renderEventPage(selected); return; }
    const events = allEvents.filter(item=>item.status==="upcoming").sort((a,b)=>a.date.localeCompare(b.date) || (a.time||"23:59").localeCompare(b.time||"23:59"));
    app.innerHTML = `<div class="page-shell">${header(pick("尚未开始","COMING UP"),"未来行程","Coming Up","按照当前时间自动整理尚未开始的公开活动，并按日期由近到远排列。","Future public events are determined from the current time and ordered from nearest to latest.")}
      <p class="schedule-result">${pick(`共有 ${events.length} 条未来行程`,`There are ${events.length} upcoming events`)}</p>
      <div class="event-grid">${events.length ? events.map(item=>`<article class="event-card upcoming">
        <div class="event-meta"><span class="event-status">${pick("尚未开始","COMING UP")} · ${materialCount(item.id)} ${pick("份物料","ITEMS")}</span><time class="event-date">${formatDate(item.date)}${item.time ? ` · ${esc(item.time)}` : ""}</time></div>
        <div class="event-copy"><h2>${esc(localized(item,"title"))}</h2>${eventLocation(item) ? `<p>${eventLocation(item)}</p>` : ""}<div class="event-trends"><span>${pick("刷趋话题","TREND TAG")}</span>${eventTrendLinks(item)}</div>${eventCoverCredit(item)}</div>
        <a class="event-action" href="#upcoming/${esc(item.id)}">${pick("进入物料页","Open materials page")} ↗</a>
      </article>`).join("") : `<div class="empty">${pick("目前没有尚未开始的公开行程。","There are no upcoming public events.")}</div>`}</div>
    </div>`;
  }

  function renderHashtags() {
    const tagHtml = tag => typeof tag === "string"
      ? `<button class="hashtag" data-tag="${esc(tag)}">${esc(tag)}</button>`
      : tag.url
        ? `<a class="hashtag hashtag-link" href="${esc(tag.url)}" target="_blank" rel="noopener noreferrer">${esc(tag.tag)} <span class="hashtag-note">${esc(tag.note || "X tag")} ↗</span></a>`
        : `<button class="hashtag" data-tag="${esc(tag.tag)}">${esc(tag.tag)}</button>`;
    const hasCopyable = data.hashtags.some(tag=>typeof tag==="string" || !tag.url);
    const note = hasCopyable
      ? pick("点击其余标签复制","Click other hashtags to copy")
      : pick("以上为各平台话题入口，点击可前往查看。","Hashtag links across platforms; click to open.");
    app.innerHTML = `<div class="page-shell">${header(pick("社交索引","SOCIAL INDEX"),"话题标签","Hashtags","各平台话题入口，点击可前往查看。","Hashtag links across platforms; click to open.")}<div class="hashtag-cloud">${data.hashtags.map(tagHtml).join("")}</div><p class="copy-note" id="copyNote">${note}</p></div>`;
  }

  function updateChrome() {
    document.title = pick("MIU ARCHIVE · Miu Natsha 中文资料馆","MIU ARCHIVE · Miu Natsha Archive");
    document.querySelector("#brandSubtitle").textContent = pick("咪呜资料馆","Miu Natsha Archive");
    document.querySelector("#footerTagline").textContent = pick("用心记录 Miu Natsha","For Miu Natsha, with care.");
    document.querySelector("#footerNotice").textContent = pick("非商业粉丝资料整理站 · 内容版权归原作者及权利人所有","Non-commercial fan archive · Rights belong to their respective owners");
    document.querySelector("#footerContact").innerHTML = pick(
      '对本网站有任何问题，请联系 <a href="https://weibo.com/u/9178952785" target="_blank" rel="noopener noreferrer">你也爱吃番茄牛腩吗</a>',
      'Questions about this site? Contact <a href="https://weibo.com/u/9178952785" target="_blank" rel="noopener noreferrer">你也爱吃番茄牛腩吗</a>'
    );
    document.querySelector("#searchKicker").textContent = pick("快捷搜索","QUICK SEARCH");
    document.querySelector("#searchTitle").textContent = pick("全站搜索","Site search");
    globalSearch.placeholder = pick("搜索标题、活动、标签、来源…","Search titles, events, tags and sources…");
    document.querySelector("#searchOpen").setAttribute("aria-label",pick("搜索","Search"));
    document.querySelector(".dialog-head button").setAttribute("aria-label",pick("关闭搜索","Close search"));
    document.querySelector("#langToggle").setAttribute("aria-label",pick("切换至英文","Switch to Chinese"));
  }

  async function render() {
    const route = routeFromHash();
    updateChrome();
    renderNav(route);
    if (route === "artist") renderArtist();
    else if (route === "brands") {
      const slug = decodeURIComponent(location.hash.replace(/^#brands\/?/, ""));
      const partner = (data.brandPartners || []).find(item=>brandSlug(item)===slug);
      if (partner) {
        const detail = await loadBrand(partner.id);
        renderBrandDetail(detail.partner,detail.materials);
      } else renderBrands();
    }
    else if (route === "works") renderWorks();
    else if (route === "magazines") {
      const slug = decodeURIComponent(location.hash.replace(/^#magazines\/?/, ""));
      const issue = slug ? (data.magazineIssues || []).find(item=>item.id===slug) : null;
      if (issue) renderMagazineDetail(issue);
      else renderMagazines();
    }
    else if (route === "shows") collectionPage(route);
    else if (route === "schedule") await renderSchedule();
    else if (route === "upcoming") await renderUpcoming();
    else if (route === "hashtags") renderHashtags();
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    app.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:"instant"});
  }

  async function search(query) {
    const q = query.trim().toLowerCase();
    if (!q) { searchResults.innerHTML = `<div class="empty">${pick("输入关键词搜索全部物料和行程。","Enter a keyword to search all materials and events.")}</div>`; return; }
    searchIndex ||= await fetchJson("./data/search-index.json");
    const matches = searchIndex.filter(item=>[item.titleZh,item.titleEn,item.text].join(" ").toLowerCase().includes(q)).slice(0,80);
    searchResults.innerHTML = matches.map(item=>`<a class="search-result" href="${esc(item.route)}"><small>${item.kind==="event" ? pick("行程与物料","SCHEDULE & MATERIALS") : item.kind==="magazine" ? pick("杂志刊期","MAGAZINE ISSUE") : esc(labels[item.type] ? pick(...labels[item.type]) : item.type)}</small><strong>${esc(pick(item.titleZh,item.titleEn) || pick("未命名资料","Untitled entry"))}</strong><span>${esc(item.text || "")}</span></a>`).join("") || `<div class="empty">${pick("没有找到相关内容。","No results found.")}</div>`;
  }

  nav.addEventListener("click", event => {
    const button = event.target.closest("[data-route]");
    if (button) location.hash = button.dataset.route;
  });
  app.addEventListener("click", event => {
    const tagButton = event.target.closest("[data-tag]");
    if (tagButton) navigator.clipboard?.writeText(tagButton.dataset.tag).then(()=>{ document.querySelector("#copyNote").textContent = pick(`已复制 ${tagButton.dataset.tag}`,`Copied ${tagButton.dataset.tag}`); });
  });
  document.querySelector("#searchOpen").addEventListener("click",()=>{ dialog.showModal(); search(""); setTimeout(()=>globalSearch.focus(),50); });
  globalSearch.addEventListener("input",()=>search(globalSearch.value));
  searchResults.addEventListener("click",()=>dialog.close());
  document.querySelector("#langToggle").addEventListener("click",()=>{ lang=lang==="zh"?"en":"zh"; localStorage.setItem("miu-archive-lang",lang); render(); });
  window.addEventListener("hashchange",()=>render().catch(showLoadError));
  window.addEventListener("keydown",event=>{ if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();dialog.showModal();globalSearch.focus();} if(event.key==="/"&&!dialog.open&&document.activeElement.tagName!=="INPUT"){event.preventDefault();dialog.showModal();globalSearch.focus();} });
  function showLoadError(error) {
    console.error(error);
    app.innerHTML = `<div class="page-shell"><div class="empty">${pick("资料加载失败，请刷新后重试。","Failed to load archive data. Please refresh and try again.")}</div></div>`;
  }
  render().catch(showLoadError);
})();
