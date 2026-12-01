(() => {
  "use strict";

  const data = window.MIU_ARCHIVE_DATA;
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
    { id: "shows", icon: "▱", zh: "节目综艺", en: "Shows" },
    { id: "merch", icon: "▢", zh: "官方周边", en: "Merch" },
    { id: "hashtags", icon: "#", zh: "话题标签", en: "Hashtags" },
    { id: "albums", icon: "▧", zh: "影像相册", en: "Albums" }
  ];

  const labels = {
    image: ["图片", "PHOTO"], video: ["视频", "VIDEO"], text: ["文字", "TEXT"], link: ["链接", "LINK"],
    completed: ["已完成", "COMPLETED"], upcoming: ["尚未开始", "COMING UP"]
  };

  let lang = localStorage.getItem("miu-archive-lang") || "zh";
  let selectedEvent = null;
  const pick = (zh, en) => lang === "zh" ? zh : (en || zh);
  const esc = (value = "") => String(value).replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
  const localized = (item, field) => pick(item[`${field}Zh`], item[`${field}En`]);
  const formatDate = (value) => new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en-GB", { year: "numeric", month: "short", day: "2-digit" }).format(new Date(`${value}T12:00:00`));
  const hasLocation = value => value && !["待公布", "待确认", "tba", "to be announced", "to be confirmed"].includes(String(value).trim().toLowerCase());
  const eventLocation = event => [...new Set([event.city, event.venue].filter(hasLocation))].map(esc).join(" · ");
  const materialBrand = item => pick(item.brandZh || item.brandEn || "其他品牌", item.brandEn || item.brandZh || "Other Brands");
  const materialCount = (eventId) => data.materials.filter(item => !eventId || item.eventId === eventId).length;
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
          <div class="portrait-card has-image">
            <img class="portrait-image" src="${esc(artist.coverImage)}" alt="Miu Natsha" loading="eager">
          </div>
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
      <div class="stat-strip">
        <div class="stat"><strong>${data.materials.length}</strong><span>${pick("当前示例物料","MATERIAL ENTRIES")}</span></div>
        <div class="stat"><strong>${data.events.length}</strong><span>${pick("收录行程","OFFICIAL EVENTS")}</span></div>
        <div class="stat"><strong>${data.updatedAt}</strong><span>${pick("最近更新","LAST UPDATED")}</span></div>
      </div>
    </div>`;
  }

  function materialCard(item) {
    const template = document.querySelector("#materialTemplate").content.cloneNode(true);
    const cover = template.querySelector(".material-cover");
    template.querySelector(".cover-kicker").textContent = `${labels[item.type] ? pick(...labels[item.type]) : pick("资料","ARCHIVE")} · ${item.date.slice(0,4)}`;
    template.querySelector(".cover-mark").textContent = item.type === "video" ? "▶" : item.type === "image" ? pick("图","IMG") : item.type === "text" ? pick("文","TXT") : "↗";
    if (item.src && item.type === "image") {
      cover.style.backgroundImage = `linear-gradient(0deg,rgba(10,10,14,.48),rgba(10,10,14,.08)),url("${item.src.replace(/"/g, "%22")}")`;
      cover.style.backgroundSize = "cover";
      cover.style.backgroundPosition = "center";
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
    template.querySelector("time").textContent = formatDate(item.date);
    template.querySelector("h3").textContent = localized(item,"title");
    template.querySelector("p").textContent = localized(item,"summary");
    template.querySelector(".tags").innerHTML = item.tags.map(tag=>`<span>#${esc(tag.replace(/^#/,""))}</span>`).join("");
    const link = template.querySelector("a");
    link.href = item.sourceUrl;
    link.textContent = item.linkZh || item.linkEn
      ? pick(item.linkZh || item.linkEn, item.linkEn || item.linkZh)
      : pick("查看来源 ↗", "Open source ↗");
    return template;
  }

  function collectionPage(route) {
    const category = categories.find(item=>item.id===route);
    const descriptions = {
      works:["影视作品、角色信息、官方预告与观看入口。","Screen works, roles, official trailers and viewing links."],
      brands:["按品牌整理广告、宣传图片、视频与相关物料。","Campaigns, photos, videos and related media organized by brand."],
      shows:["节目、综艺、直播和公开访谈的观看记录。","Shows, variety programs, livestreams and public interviews."],
      merch:["仅收录官方周边与官方购买来源，不在本站交易。","Official merchandise and purchase sources only; no sales are processed here."],
      albums:["按主题或行程组织的图片与视频合集。","Photo and video collections organized by topic or event."]
    };
    const brandNames = route === "brands" ? (data.brandPartners || []).map(item=>pick(item.zh,item.en)) : [];
    const allowedBrands = new Set(brandNames);
    const items = data.materials.filter(item=>(item.category===route || (route==="albums" && item.type==="image")) && (route!=="brands" || allowedBrands.has(materialBrand(item))));
    app.innerHTML = `<div class="page-shell">${header(pick("资料分类","ARCHIVE CATEGORY"),category.zh,category.en,...descriptions[route])}
      <div class="toolbar ${route === "brands" ? "has-brand-filter" : ""}"><label><span>⌕</span><input id="localSearch" type="search" placeholder="${pick("搜索当前栏目…","Search this category…")}"></label>${route === "brands" ? `<select id="brandFilter" aria-label="${pick("按品牌筛选","Filter by brand")}"><option value="">${pick("全部品牌","All brands")}</option>${brandNames.map(name=>`<option value="${esc(name)}">${esc(name)}</option>`).join("")}</select>` : ""}<select id="typeFilter"><option value="">${pick("全部形式","All formats")}</option><option value="image">${pick("图片","Photos")}</option><option value="video">${pick("视频","Videos")}</option><option value="text">${pick("文字","Text")}</option><option value="link">${pick("链接","Links")}</option></select><select id="yearFilter"><option value="">${pick("全部年份","All years")}</option>${[...new Set(items.map(item=>item.date.slice(0,4)))].map(y=>`<option>${y}</option>`).join("")}</select></div>
      <div class="${route === "brands" ? "brand-groups" : "material-grid"}" id="materialGrid"></div>
    </div>`;
    const grid = document.querySelector("#materialGrid");
    const draw = () => {
      const query = document.querySelector("#localSearch").value.trim().toLowerCase();
      const brand = document.querySelector("#brandFilter")?.value || "";
      const type = document.querySelector("#typeFilter").value;
      const year = document.querySelector("#yearFilter").value;
      const filtered = items.filter(item => (!brand || materialBrand(item)===brand) && (!type || item.type===type) && (!year || item.date.startsWith(year)) && (!query || [materialBrand(item),localized(item,"title"),localized(item,"summary"),...item.tags].join(" ").toLowerCase().includes(query)));
      grid.innerHTML = "";
      if (route === "brands") {
        const groups = brandNames.map(name=>[name,filtered.filter(item=>materialBrand(item)===name)]).filter(([name,groupItems])=>{
          if (brand && name!==brand) return false;
          if (type || year) return groupItems.length>0;
          return !query || name.toLowerCase().includes(query) || groupItems.length>0;
        });
        groups.forEach(([name,groupItems])=>{
          const section = document.createElement("section");
          section.className = "brand-material-group";
          section.innerHTML = `<div class="brand-group-head"><div><span>${pick("合作品牌","BRAND PARTNER")}</span><h2>${esc(name)}</h2></div><strong>${groupItems.length}<small>${pick("份物料"," items")}</small></strong></div><div class="material-grid"></div>`;
          const groupGrid = section.querySelector(".material-grid");
          if (groupItems.length) {
            groupItems.sort((a,b)=>b.date.localeCompare(a.date)).forEach(item=>groupGrid.append(materialCard(item)));
          } else {
            groupGrid.className = "brand-empty";
            groupGrid.textContent = pick("该品牌的物料正在整理中。","Materials for this brand are being organized.");
          }
          grid.append(section);
        });
        if (!groups.length) grid.innerHTML = `<div class="empty">${pick("没有符合当前条件的品牌物料。","No brand materials match the current filters.")}</div>`;
      } else {
        filtered.forEach(item=>grid.append(materialCard(item)));
        if (!filtered.length) grid.innerHTML = `<div class="empty">${pick("这个栏目还没有符合条件的物料。先在 content.js 中添加第一条吧。","No matching entries yet. Add the first one in content.js.")}</div>`;
      }
    };
    document.querySelector("#localSearch").addEventListener("input",draw);
    document.querySelector("#brandFilter")?.addEventListener("change",draw);
    document.querySelector("#typeFilter").addEventListener("change",draw);
    document.querySelector("#yearFilter").addEventListener("change",draw);
    draw();
  }

  function renderSchedule() {
    selectedEvent = location.hash.replace(/^#schedule\/?/, "") || null;
    const event = data.events.find(item=>item.id===selectedEvent);
    if (event) { renderEventPage(event); return; }
    const events = data.events.filter(item=>item.status==="completed").sort((a,b)=>b.date.localeCompare(a.date));
    const years = [...new Set(events.map(item=>item.date.slice(0,4)))].sort((a,b)=>b.localeCompare(a));
    app.innerHTML = `<div class="page-shell">${header(pick("历史记录","PAST SCHEDULE"),"官方公开行程","Schedule","","")}
      <div class="schedule-filter history-filter" aria-label="${pick("按时间筛选行程","Filter schedule by time")}">
        <label><span>${pick("年份","Year")}</span><select id="scheduleYear"><option value="">${pick("全部年份","All years")}</option>${years.map(year=>`<option value="${year}">${year}</option>`).join("")}</select></label>
        <label><span>${pick("月份","Month")}</span><select id="scheduleMonth"><option value="">${pick("全部月份","All months")}</option>${Array.from({length:12},(_,index)=>`<option value="${String(index+1).padStart(2,"0")}">${pick(`${index+1}月`,new Intl.DateTimeFormat("en",{month:"long"}).format(new Date(2026,index,1)))}</option>`).join("")}</select></label>
        <button id="scheduleReset" type="button">${pick("重置筛选","Reset")}</button>
      </div>
      <p class="schedule-result" id="scheduleResult"></p>
      <div class="event-grid" id="eventGrid"></div>
    </div>`;
    const grid = document.querySelector("#eventGrid");
    const draw = () => {
      const year = document.querySelector("#scheduleYear").value;
      const month = document.querySelector("#scheduleMonth").value;
      const filtered = events.filter(item => (!year || item.date.startsWith(year)) && (!month || item.date.slice(5,7)===month));
      document.querySelector("#scheduleResult").textContent = pick(`显示 ${filtered.length} 条行程`,`Showing ${filtered.length} events`);
      grid.innerHTML = filtered.length ? filtered.map(item=>`<article class="event-card ${item.status}">
        <div class="event-meta"><div class="event-photo-frame"><div class="event-photo ${item.coverImage ? "has-image" : ""}">${item.coverImage ? `<img src="${esc(item.coverImage)}" alt="${esc(localized(item,"title"))}" loading="lazy">` : `<span>${pick("活动照片","EVENT PHOTO")}</span>`}</div></div>${eventCoverCredit(item)}</div>
        <div class="event-copy"><time class="event-card-date">${formatDate(item.date)}</time><h2>${esc(localized(item,"title"))}</h2>${eventLocation(item) ? `<p>${eventLocation(item)}</p>` : ""}<div class="event-trends"><span>${pick("刷趋话题","TREND TAG")}</span>${eventTrendLinks(item)}</div></div>
        <a class="event-action" href="#schedule/${esc(item.id)}">${pick("进入物料页","Open materials page")} ↗</a>
      </article>`).join("") : `<div class="empty">${pick("没有符合当前时间条件的行程。","No events match the selected time filters.")}</div>`;
    };
    ["scheduleYear","scheduleMonth"].forEach(id=>document.querySelector(`#${id}`).addEventListener("change",draw));
    document.querySelector("#scheduleReset").addEventListener("click",()=>{
      ["scheduleYear","scheduleMonth"].forEach(id=>{ document.querySelector(`#${id}`).value=""; });
      draw();
    });
    draw();
  }

  function renderEventPage(event) {
    const items = data.materials.filter(item=>item.eventId===event.id);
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
    const draw = type => {
      const filtered = items.filter(item=>!type || item.type===type);
      grid.innerHTML = "";
      filtered.forEach(item=>grid.append(materialCard(item)));
      if (!filtered.length) grid.innerHTML = `<div class="empty">${pick("这个行程暂时还没有添加此类物料。","No materials of this type have been added yet.")}</div>`;
    };
    document.querySelectorAll("[data-material-filter]").forEach(button=>button.addEventListener("click",()=>{
      document.querySelectorAll("[data-material-filter]").forEach(item=>item.classList.remove("active"));
      button.classList.add("active");
      draw(button.dataset.materialFilter);
    }));
    draw("");
  }

  function renderUpcoming() {
    selectedEvent = location.hash.replace(/^#upcoming\/?/, "") || null;
    const selected = data.events.find(item=>item.id===selectedEvent && item.status==="upcoming");
    if (selected) { renderEventPage(selected); return; }
    const events = data.events.filter(item=>item.status==="upcoming").sort((a,b)=>a.date.localeCompare(b.date) || (a.time||"23:59").localeCompare(b.time||"23:59"));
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
    app.innerHTML = `<div class="page-shell">${header(pick("社交索引","SOCIAL INDEX"),"话题标签","Hashtags","点击标签即可复制，方便检索历史讨论或参与官方话题。","Click a hashtag to copy it for archive search or official campaigns.")}<div class="hashtag-cloud">${data.hashtags.map(tag=>`<button class="hashtag" data-tag="${esc(tag)}">${esc(tag)}</button>`).join("")}</div><p class="copy-note" id="copyNote">${pick("点击任意标签复制","Click any hashtag to copy")}</p></div>`;
  }

  function updateChrome() {
    document.title = pick("MIU ARCHIVE · Miu Natsha 中文资料馆","MIU ARCHIVE · Miu Natsha Archive");
    document.querySelector("#brandSubtitle").textContent = pick("米乌中文资料馆","Miu Natsha Archive");
    document.querySelector("#footerTagline").textContent = pick("用心记录 Miu Natsha","For Miu Natsha, with care.");
    document.querySelector("#footerNotice").textContent = pick("非商业粉丝资料整理站 · 内容版权归原作者及权利人所有","Non-commercial fan archive · Rights belong to their respective owners");
    document.querySelector("#footerReference").textContent = pick("信息架构参考 LenaMiu ↗","Information architecture reference: LenaMiu ↗");
    document.querySelector("#searchKicker").textContent = pick("快捷搜索","QUICK SEARCH");
    document.querySelector("#searchTitle").textContent = pick("全站搜索","Site search");
    globalSearch.placeholder = pick("搜索标题、活动、标签、来源…","Search titles, events, tags and sources…");
    document.querySelector("#searchOpen").setAttribute("aria-label",pick("搜索","Search"));
    document.querySelector(".dialog-head button").setAttribute("aria-label",pick("关闭搜索","Close search"));
    document.querySelector("#langToggle").setAttribute("aria-label",pick("切换至英文","Switch to Chinese"));
  }

  function render() {
    const route = routeFromHash();
    updateChrome();
    renderNav(route);
    if (route === "artist") renderArtist();
    else if (["works","brands","shows","merch","albums"].includes(route)) collectionPage(route);
    else if (route === "schedule") renderSchedule();
    else if (route === "upcoming") renderUpcoming();
    else if (route === "hashtags") renderHashtags();
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    app.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:"instant"});
  }

  function search(query) {
    const q = query.trim().toLowerCase();
    if (!q) { searchResults.innerHTML = `<div class="empty">${pick("输入关键词搜索全部物料和行程。","Enter a keyword to search all materials and events.")}</div>`; return; }
    const materialMatches = data.materials.filter(item=>item.category!=="news" && [item.titleZh,item.titleEn,item.summaryZh,item.summaryEn,...item.tags].join(" ").toLowerCase().includes(q));
    const eventMatches = data.events.filter(item=>[item.titleZh,item.titleEn,item.city,item.venue,item.noteZh,item.noteEn].join(" ").toLowerCase().includes(q));
    searchResults.innerHTML = [
      ...eventMatches.map(item=>`<a class="search-result" href="#${item.status==="upcoming"?"upcoming":"schedule"}/${esc(item.id)}"><small>${pick("行程与物料","SCHEDULE & MATERIALS")}</small><strong>${esc(localized(item,"title"))}</strong><span>${esc(formatDate(item.date))} · ${materialCount(item.id)} ${pick("份物料","items")}</span></a>`),
      ...materialMatches.map(item=>`<a class="search-result" href="#${esc(item.category)}"><small>${esc(labels[item.type] ? pick(...labels[item.type]) : item.type)}</small><strong>${esc(localized(item,"title"))}</strong><span>${esc(localized(item,"summary"))}</span></a>`)
    ].join("") || `<div class="empty">${pick("没有找到相关内容。","No results found.")}</div>`;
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
  window.addEventListener("hashchange",render);
  window.addEventListener("keydown",event=>{ if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();dialog.showModal();globalSearch.focus();} if(event.key==="/"&&!dialog.open&&document.activeElement.tagName!=="INPUT"){event.preventDefault();dialog.showModal();globalSearch.focus();} });
  render();
})();
